<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
body{font-family:DejaVu Sans,sans-serif;color:#183b36;font-size:11px}h1{color:#126858}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{padding:9px;border:1px solid #dce7e3;text-align:left}th{background:#eff8f5}
</style></head><body>
<h1>ServiceDesk 360 - Ticket Report</h1>
<p>Period: {{ $from }} to {{ $to }}</p>
<p>Total tickets: {{ $tickets->count() }}</p>
<table><thead><tr><th>Ticket</th><th>Title</th><th>Category</th><th>Status</th><th>Priority</th><th>Created</th></tr></thead><tbody>
@foreach($tickets as $ticket)
<tr><td>{{ $ticket->ticket_number }}</td><td>{{ $ticket->title }}</td><td>{{ $ticket->category?->name }}</td><td>{{ $ticket->status }}</td><td>{{ $ticket->priority }}</td><td>{{ $ticket->created_at?->format('Y-m-d') }}</td></tr>
@endforeach
</tbody></table></body></html>
