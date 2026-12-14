<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use Barryvdh\DomPDF\Facade\Pdf;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $from = $request->input('from', now()->subDays(30)->toDateString());
        $to = $request->input('to', now()->toDateString());
        $base = Ticket::whereBetween('created_at', [$from.' 00:00:00', $to.' 23:59:59']);

        return Inertia::render('Reports/Index', [
            'filters' => ['from' => $from, 'to' => $to],
            'summary' => [
                'total' => (clone $base)->count(),
                'open' => (clone $base)->whereIn('status', ['new','open','in_progress'])->count(),
                'resolved' => (clone $base)->whereIn('status', ['resolved','closed'])->count(),
                'urgent' => (clone $base)->where('priority', 'urgent')->count(),
            ],
            'byStatus' => (clone $base)->select('status', DB::raw('count(*) as total'))->groupBy('status')->get(),
            'byPriority' => (clone $base)->select('priority', DB::raw('count(*) as total'))->groupBy('priority')->get(),
        ]);
    }

    public function pdf(Request $request)
    {
        $from = $request->input('from', now()->subDays(30)->toDateString());
        $to = $request->input('to', now()->toDateString());
        $tickets = Ticket::with('category')->whereBetween('created_at', [$from.' 00:00:00', $to.' 23:59:59'])->latest()->get();
        $pdf = Pdf::loadView('reports.pdf', compact('tickets', 'from', 'to'));
        return $pdf->download('servicedesk-report.pdf');
    }
}
