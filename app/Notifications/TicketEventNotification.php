<?php

namespace App\Notifications;

use App\Models\Ticket;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class TicketEventNotification extends Notification
{
    use Queueable;

    public function __construct(public Ticket $ticket, public string $event) {}

    public function via(object $notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('ServiceDesk 360 - '.$this->event)
            ->greeting('Hello '.$notifiable->name)
            ->line('There is an update concerning ticket '.$this->ticket->ticket_number.'.')
            ->line($this->ticket->title)
            ->action('Open ServiceDesk', route('tickets.show', $this->ticket))
            ->line('Thank you for using ServiceDesk 360.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'ticket_id' => $this->ticket->id,
            'ticket_number' => $this->ticket->ticket_number,
            'title' => $this->ticket->title,
            'event' => $this->event,
        ];
    }
}
