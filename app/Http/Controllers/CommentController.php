<?php

namespace App\Http\Controllers;

use App\Models\Attachment;
use App\Models\Comment;
use App\Models\Ticket;
use App\Models\TicketHistory;
use App\Models\User;
use App\Notifications\TicketEventNotification;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function store(Request $request, Ticket $ticket)
    {
        $user = auth()->user();
        if ($user->role === 'customer') abort_unless($ticket->customer_id === $user->id, 403);
        if ($user->role === 'agent') abort_unless($ticket->assigned_to === $user->id, 403);
        abort_if($ticket->status === 'closed' && $user->role === 'customer', 422, 'This ticket is closed.');

        $data = $request->validate([
            'body' => ['required', 'string', 'max:8000'],
            'visibility' => ['nullable', 'in:public,internal'],
            'attachments.*' => ['nullable', 'file', 'max:5120', 'mimes:pdf,png,jpg,jpeg,doc,docx,txt'],
        ]);
        $visibility = in_array($user->role, ['admin', 'agent']) ? ($data['visibility'] ?? 'public') : 'public';
        $comment = Comment::create([
            'ticket_id' => $ticket->id, 'user_id' => $user->id,
            'body' => $data['body'], 'visibility' => $visibility,
        ]);
        foreach ($request->file('attachments', []) as $file) {
            $path = $file->store('ticket-attachments');
            Attachment::create([
                'ticket_id' => $ticket->id, 'comment_id' => $comment->id,
                'uploaded_by' => $user->id, 'original_name' => $file->getClientOriginalName(),
                'file_path' => $path, 'mime_type' => $file->getMimeType(), 'file_size' => $file->getSize(),
            ]);
        }
        TicketHistory::create(['ticket_id' => $ticket->id, 'user_id' => $user->id, 'action' => 'comment_added', 'new_value' => $visibility]);
        if ($visibility === 'public') {
            if ($user->role === 'customer') {
                $ticket->agent?->notify(new TicketEventNotification($ticket, 'New customer reply'));
                $admins = User::where('role', 'admin')->where('is_active', true)->get();
                $admins->each(fn ($admin) => $admin->notify(new TicketEventNotification($ticket, 'New customer reply')));
            } else {
                $ticket->customer?->notify(new TicketEventNotification($ticket, 'New support reply'));
            }
        }
        return back()->with('success', 'Your message has been added.');
    }
}
