<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Ticket;
use App\Models\TicketHistory;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::updateOrCreate(['email' => 'admin@servicedesk.test'], ['name' => 'System Admin', 'password' => 'password', 'role' => 'admin', 'is_active' => true]);
        $agent = User::updateOrCreate(['email' => 'agent@servicedesk.test'], ['name' => 'Support Agent', 'password' => 'password', 'role' => 'agent', 'is_active' => true]);
        $customer = User::updateOrCreate(['email' => 'customer@servicedesk.test'], ['name' => 'Demo Customer', 'password' => 'password', 'role' => 'customer', 'is_active' => true]);

        foreach (['Technical Support', 'Billing', 'Account Access', 'General Inquiry'] as $name) {
            Category::firstOrCreate(['name' => $name], ['description' => $name.' requests', 'is_active' => true]);
        }

        if (Ticket::count() === 0) {
            $category = Category::first();
            foreach ([
                ['Cannot access my account', 'I need help accessing my account.', 'new', 'high'],
                ['Question about an invoice', 'Please explain the latest invoice.', 'in_progress', 'medium'],
                ['Application loading issue', 'The page takes too long to load.', 'resolved', 'urgent'],
            ] as [$title, $description, $status, $priority]) {
                $ticket = Ticket::create([
                    'ticket_number' => 'SD-' . strtoupper(substr(md5($title), 0, 7)),
                    'title' => $title, 'description' => $description, 'status' => $status,
                    'priority' => $priority, 'customer_id' => $customer->id,
                    'assigned_to' => $agent->id, 'category_id' => $category->id,
                    'resolved_at' => $status === 'resolved' ? now() : null,
                ]);
                TicketHistory::create(['ticket_id' => $ticket->id, 'user_id' => $admin->id, 'action' => 'created', 'new_value' => 'Seed demo ticket']);
            }
        }
    }
}
