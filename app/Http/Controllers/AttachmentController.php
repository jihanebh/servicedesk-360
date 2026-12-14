<?php

namespace App\Http\Controllers;

use App\Models\Attachment;
use Illuminate\Support\Facades\Storage;

class AttachmentController extends Controller
{
    public function download(Attachment $attachment)
    {
        $user = auth()->user();
        $ticket = $attachment->ticket;
        $attachment->loadMissing('comment');
        if ($user->role === 'customer') {
            abort_unless($ticket->customer_id === $user->id, 403);
            abort_if($attachment->comment?->visibility === 'internal', 404);
        }
        if ($user->role === 'agent') abort_unless($ticket->assigned_to === $user->id, 403);
        abort_unless(Storage::disk('local')->exists($attachment->file_path), 404);
        return Storage::disk('local')->download($attachment->file_path, $attachment->original_name);
    }
}
