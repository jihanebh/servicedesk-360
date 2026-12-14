import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import { Ticket, Clock3, CheckCircle2, Plus, ArrowUpRight } from 'lucide-react';

export default function Dashboard({ stats, recentTickets, agentsCount }) {
  const cards = [
    ['Total tickets', stats.total, Ticket, 'bg-brand-50 text-brand-700'],
    ['New requests', stats.new, Clock3, 'bg-amber-50 text-amber-700'],
    ['In progress', stats.in_progress, Clock3, 'bg-sky-50 text-sky-700'],
    ['Resolved', stats.resolved, CheckCircle2, 'bg-emerald-50 text-emerald-700'],
  ];
  return <AppLayout title="Dashboard"><Head title="Dashboard"/>
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-2xl font-black">Good to see you 👋</h2><p className="mt-1 text-sm text-slate-400">Here is what is happening in your support workspace.</p></div><Link href="/tickets/create" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-bold text-white"><Plus size={17}/> New ticket</Link></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,value,Icon,style])=><div key={label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-400">{label}</span><span className={`rounded-xl p-2 ${style}`}><Icon size={18}/></span></div><div className="mt-4 text-3xl font-black">{value}</div></div>)}</div>
    {agentsCount !== null && agentsCount !== undefined && <div className="mt-4 rounded-2xl bg-brand-50 p-4 text-sm font-semibold text-brand-800">Active support agents: {agentsCount}</div>}
    <div className="mt-8 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h3 className="font-extrabold">Recent tickets</h3><p className="mt-1 text-xs text-slate-400">Latest activity in your workspace</p></div><Link href="/tickets" className="flex items-center gap-1 text-sm font-bold text-brand-700">View all <ArrowUpRight size={15}/></Link></div>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400"><tr><th className="px-5 py-4">Ticket</th><th className="px-5 py-4">Customer</th><th className="px-5 py-4">Category</th><th className="px-5 py-4">Priority</th><th className="px-5 py-4">Status</th></tr></thead><tbody>{recentTickets.map(t=><tr key={t.id} className="border-t border-slate-50"><td className="px-5 py-4"><Link className="font-bold text-brand-700" href={`/tickets/${t.id}`}>{t.ticket_number}</Link><div className="mt-1 text-xs text-slate-400">{t.title}</div></td><td className="px-5 py-4">{t.customer?.name}</td><td className="px-5 py-4">{t.category?.name}</td><td className="px-5 py-4 capitalize">{t.priority}</td><td className="px-5 py-4"><span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold capitalize text-brand-700">{t.status.replace('_',' ')}</span></td></tr>)}</tbody></table>{recentTickets.length===0&&<p className="p-8 text-center text-sm text-slate-400">No tickets yet. Create your first ticket.</p>}</div></div>
  </AppLayout>;
}
