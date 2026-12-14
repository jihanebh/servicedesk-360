<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Ticket extends Model
{
    protected $fillable = [
        'ticket_number', 'title', 'description', 'status', 'priority',
        'customer_id', 'assigned_to', 'category_id', 'resolved_at',
    ];

    protected function casts(): array { return ['resolved_at' => 'datetime']; }

    public function customer(): BelongsTo { return $this->belongsTo(User::class, 'customer_id'); }
    public function agent(): BelongsTo { return $this->belongsTo(User::class, 'assigned_to'); }
    public function category(): BelongsTo { return $this->belongsTo(Category::class); }
    public function comments(): HasMany { return $this->hasMany(Comment::class); }
    public function attachments(): HasMany { return $this->hasMany(Attachment::class); }
    public function history(): HasMany { return $this->hasMany(TicketHistory::class); }
}
