import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Reports({ filters, summary, byStatus, byPriority }) {
  const statusData = byStatus.map(x=>({name:x.status.replace('_',' '), total:x.total}));
  const priorityData = byPriority.map(x=>({name:x.priority, total:x.total}));
  return <AppLayout title="Reports"><Head title="Reports"/><div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-black">Reports & analytics</h2><p className="mt-1 text-sm text-slate-400">Understand your support performance.</p></div><a href={`/reports/pdf?from=${filters.from}&to=${filters.to}`} className="rounded-xl bg-brand-600 px-4 py-3 text-sm font-bold text-white">Export PDF</a></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['Total tickets',summary.total],['Open tickets',summary.open],['Resolved',summary.resolved],['Urgent',summary.urgent]].map(([label,value])=><div key={label} className="rounded-2xl border border-slate-100 bg-white p-5"><div className="text-sm font-semibold text-slate-400">{label}</div><div className="mt-3 text-3xl font-black">{value}</div></div>)}</div>
    <div className="mt-6 grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-slate-100 bg-white p-5"><h3 className="mb-5 font-extrabold">Tickets by status</h3><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={statusData}><XAxis dataKey="name"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="total" fill="#169b80" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div></div><div className="rounded-2xl border border-slate-100 bg-white p-5"><h3 className="mb-5 font-extrabold">Tickets by priority</h3><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={priorityData}><XAxis dataKey="name"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="total" fill="#5aa995" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div></div></div>
  </AppLayout>;
}
