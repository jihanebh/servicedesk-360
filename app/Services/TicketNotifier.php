<?php

namespace App\Services;

use App\Models\Ticket;
use App\Notifications\TicketEventNotification;

class TicketNotifier
{
    public function notify(Ticket $ticket, string $event, array $recipients = []): void
    {
        foreach (collect($recipients)->filter()->unique('id') as $recipient) {
            $recipient->notify(new TicketEventNotification($ticket, $event));
        }
    }
}
