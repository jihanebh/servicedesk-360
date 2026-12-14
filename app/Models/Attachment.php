<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Attachment extends Model
{
    protected $fillable = ['ticket_id', 'comment_id', 'uploaded_by', 'original_name', 'file_path', 'mime_type', 'file_size'];
    public function ticket(): BelongsTo { return $this->belongsTo(Ticket::class); }
    public function comment(): BelongsTo { return $this->belongsTo(Comment::class); }
    public function uploader(): BelongsTo { return $this->belongsTo(User::class, 'uploaded_by'); }
}
