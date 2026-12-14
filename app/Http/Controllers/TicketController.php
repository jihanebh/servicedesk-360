<?php

namespace App\Http\Controllers;

use App\Models\Attachment;
use App\Models\Category;
use App\Models\Ticket;
use App\Models\TicketHistory;
use App\Models\User;
use App\Notifications\TicketEventNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class TicketController extends Controller
{
    private function visibleQuery()
    {
        $user = auth()->user();
        $query = Ticket::query();
        if ($user->role === 'customer') $query->where('customer_id', $user->id);
        elseif ($user->role === 'agent') $query->where('assigned_to', $user->id);
        return $query;
    }

    public function index(Request $request)
    {
        $query = $this->visibleQuery()->with(['customer:id,name,email', 'agent:id,name', 'category:id,name']);
        if ($request->filled('search')) {
            $search = $request->string('search');
            $query->where(fn($q) => $q->where('ticket_number', 'like', "%{$search}%")->orWhere('title', 'like', "%{$search}%"));
        }
        if ($request->filled('status')) $query->where('status', $request->status);
        if ($request->filled('priority')) $query->where('priority', $request->priority);

        return Inertia::render('Tickets/Index', [
            'tickets' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only('search', 'status', 'priority'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Tickets/Create', ['categories' => Category::where('is_active', true)->orderBy('name')->get()]);
    }

    public function store(Request $request)
    {
        abort_unless(in_array(auth()->user()->role, ['customer', 'admin']), 403);
        $data = $request->validate([
            'title' => ['required', 'string', 'max:180'],
            'description' => ['required', 'string', 'max:10000'],
            'category_id' => ['required', 'exists:categories,id'],
            'priority' => ['required', 'in:low,medium,high,urgent'],
            'attachments.*' => ['nullable', 'file', 'max:5120', 'mimes:pdf,png,jpg,jpeg,doc,docx,txt'],
        ]);

        $ticket = Ticket::create([
            'ticket_number' => 'SD-' . strtoupper(Str::random(7)),
            'title' => $data['title'],
            'description' => $data['description'],
            'category_id' => $data['category_id'],
            'priority' => $data['priority'],
            'customer_id' => auth()->id(),
            'status' => 'new',
        ]);

        TicketHistory::create(['ticket_id' => $ticket->id, 'user_id' => auth()->id(), 'action' => 'created', 'new_value' => 'Ticket created']);
        $this->saveAttachments($request, $ticket);
        User::where('role', 'admin')->where('is_active', true)->get()->each(
            fn (User $admin) => $admin->notify(new TicketEventNotification($ticket, 'New ticket created'))
        );

        return redirect()->route('tickets.show', $ticket)->with('success', 'Ticket created successfully.');
    }

    public function show(Ticket $ticket)
    {
        $this->authorizeTicket($ticket);
        $ticket->load(['customer:id,name,email', 'agent:id,name', 'category', 'comments.user:id,name,role', 'comments.attachments.uploader:id,name', 'attachments.uploader:id,name', 'history.user:id,name']);
        $user = auth()->user();
        $ticket->setRelation('comments', $ticket->comments->filter(fn($c) => $c->visibility === 'public' || in_array($user->role, ['admin', 'agent'])));
        if ($user->role === 'customer') {
            $ticket->setRelation('attachments', $ticket->attachments->filter(fn ($attachment) => !$attachment->comment_id || $attachment->comment?->visibility === 'public'));
        }
        return Inertia::render('Tickets/Show', [
            'ticket' => $ticket,
            'agents' => $user->role === 'admin' ? User::where('role', 'agent')->where('is_active', true)->get(['id','name']) : [],
        ]);
    }

    public function update(Request $request, Ticket $ticket)
    {
        $user = auth()->user();
        abort_unless($user->role === 'admin' || ($user->role === 'agent' && $ticket->assigned_to === $user->id), 403);
        $rules = [
            'status' => ['nullable', 'in:new,open,in_progress,resolved,closed'],
            'priority' => ['nullable', 'in:low,medium,high,urgent'],
        ];
        if ($user->role === 'admin') $rules['assigned_to'] = ['nullable', 'exists:users,id'];
        $data = $request->validate($rules);
        if (isset($data['assigned_to'])) {
            $agent = User::findOrFail($data['assigned_to']);
            abort_unless($agent->role === 'agent' && $agent->is_active, 422);
        }
        foreach (['status', 'priority', 'assigned_to'] as $field) {
            if (array_key_exists($field, $data) && $ticket->{$field} != $data[$field]) {
                TicketHistory::create([
                    'ticket_id' => $ticket->id, 'user_id' => auth()->id(), 'action' => $field,
                    'old_value' => (string) ($ticket->{$field} ?? ''),
                    'new_value' => (string) ($data[$field] ?? ''),
                ]);
            }
        }
        if (($data['status'] ?? null) === 'resolved') $data['resolved_at'] = now();
        if (($data['status'] ?? null) && $data['status'] !== 'resolved') $data['resolved_at'] = null;
        $ticket->update($data);
        if (isset($data['assigned_to']) && $data['assigned_to']) {
            $ticket->agent?->notify(new TicketEventNotification($ticket, 'Ticket assigned to you'));
        }
        if (isset($data['status'])) {
            $ticket->customer?->notify(new TicketEventNotification($ticket, 'Ticket status updated'));
        }
        return back()->with('success', 'Ticket updated.');
    }

    private function authorizeTicket(Ticket $ticket): void
    {
        $user = auth()->user();
        if ($user->role === 'customer') abort_unless($ticket->customer_id === $user->id, 403);
        elseif ($user->role === 'agent') abort_unless($ticket->assigned_to === $user->id, 403);
    }

    private function saveAttachments(Request $request, Ticket $ticket, $comment = null): void
    {
        foreach ($request->file('attachments', []) as $file) {
            $path = $file->store('ticket-attachments');
            Attachment::create([
                'ticket_id' => $ticket->id, 'comment_id' => $comment?->id,
                'uploaded_by' => auth()->id(), 'original_name' => $file->getClientOriginalName(),
                'file_path' => $path, 'mime_type' => $file->getMimeType(), 'file_size' => $file->getSize(),
            ]);
        }
    }
}
