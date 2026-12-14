<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $user = auth()->user();
        $query = Ticket::query();
        if ($user->role === 'customer') $query->where('customer_id', $user->id);
        if ($user->role === 'agent') $query->where('assigned_to', $user->id);

        $tickets = (clone $query)->with(['customer', 'agent', 'category'])->latest()->limit(6)->get();
        $stats = [
            'total' => (clone $query)->count(),
            'new' => (clone $query)->where('status', 'new')->count(),
            'in_progress' => (clone $query)->where('status', 'in_progress')->count(),
            'resolved' => (clone $query)->whereIn('status', ['resolved', 'closed'])->count(),
        ];

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'recentTickets' => $tickets,
            'agentsCount' => $user->role === 'admin' ? User::where('role', 'agent')->count() : null,
        ]);
    }
}
