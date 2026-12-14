import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import { Paperclip, Send } from 'lucide-react';

export default function Show({ ticket, agents }) {
  const { auth } = usePage().props;
  const user = auth?.user;
  const form = useForm({ body:'', visibility:'public', attachments:[] });
  const adminForm = useForm({ status:ticket.status, priority:ticket.priority, assigned_to:ticket.assigned_to||'' });
  const submit = e => { e.preventDefault(); form.post(`/tickets/${ticket.id}/comments`, { forceFormData:true, onSuccess:()=>form.reset('body','attachments') }); };
  const update = e => { e.preventDefault(); adminForm.patch(`/tickets/${ticket.id}`); };
  return <AppLayout title={ticket.ticket_number}><Head title={ticket.ticket_number}/><div className="mb-5"><Link href="/tickets" className="text-sm font-bold text-brand-700">← Back to tickets</Link></div>
    <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <div className="space-y-5">
        <section className="rounded-2xl border border-slate-100 bg-white p-6"><div className="flex flex-wrap items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-widest text-brand-600">{ticket.ticket_number}</span><span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold capitalize text-brand-700">{ticket.status.replace('_',' ')}</span></div><h2 className="mt-3 text-2xl font-black">{ticket.title}</h2><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">{ticket.description}</p><div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-500"><span className="rounded-lg bg-slate-100 px-3 py-2">{ticket.category?.name}</span><span className="rounded-lg bg-slate-100 px-3 py-2 capitalize">Priority: {ticket.priority}</span><span className="rounded-lg bg-slate-100 px-3 py-2">Customer: {ticket.customer?.name}</span></div></section>
        <section className="rounded-2xl border border-slate-100 bg-white p-6"><h3 className="mb-5 font-extrabold">Conversation</h3><div className="space-y-4">{ticket.comments.map(c=><div key={c.id} className={`rounded-2xl p-4 ${c.visibility==='internal'?'border border-amber-200 bg-amber-50':'bg-slate-50'}`}><div className="mb-2 flex flex-wrap items-center justify-between gap-2"><div className="text-sm font-bold">{c.user?.name} <span className="ml-1 text-xs font-normal text-slate-400">({c.user?.role})</span></div>{c.visibility==='internal'&&<span className="text-xs font-bold text-amber-800">INTERNAL NOTE</span>}</div><p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">{c.body}</p>{c.attachments?.map(a=><a key={a.id} href={`/attachments/${a.id}/download`} className="mt-3 flex items-center gap-2 text-xs font-bold text-brand-700"><Paperclip size={14}/>{a.original_name}</a>)}</div>)}</div>
          <form onSubmit={submit} className="mt-6 border-t border-slate-100 pt-5"><label className="field-label">Your message</label><textarea className="field" rows="4" value={form.data.body} onChange={e=>form.setData('body',e.target.value)} placeholder="Write a reply..."/>{form.errors.body&&<p className="error">{form.errors.body}</p>}
            {['admin','agent'].includes(user?.role)&&<label className="mt-3 flex items-center gap-2 text-sm text-amber-800"><input type="checkbox" checked={form.data.visibility==='internal'} onChange={e=>form.setData('visibility',e.target.checked?'internal':'public')}/> Add as internal note (staff only)</label>}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><input type="file" multiple className="max-w-full text-xs text-slate-500" onChange={e=>form.setData('attachments',Array.from(e.target.files))}/><button disabled={form.processing} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white"><Send size={15}/> Send message</button></div>
          </form>
        </section>
      </div>
      <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-5"><h3 className="mb-4 font-extrabold">Ticket details</h3><div className="space-y-3 text-sm"><div><div className="text-xs text-slate-400">Assigned agent</div><div className="font-semibold">{ticket.agent?.name||'Not assigned'}</div></div><div><div className="text-xs text-slate-400">Created</div><div className="font-semibold">{new Date(ticket.created_at).toLocaleString()}</div></div></div>
        {agents.length>0&&<form onSubmit={update} className="mt-5 space-y-3 border-t border-slate-100 pt-5"><div><label className="field-label">Assign agent</label><select className="field" value={adminForm.data.assigned_to} onChange={e=>adminForm.setData('assigned_to',e.target.value)}><option value="">Unassigned</option>{agents.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></div><div><label className="field-label">Status</label><select className="field" value={adminForm.data.status} onChange={e=>adminForm.setData('status',e.target.value)}>{['new','open','in_progress','resolved','closed'].map(s=><option key={s} value={s}>{s.replace('_',' ')}</option>)}</select></div><div><label className="field-label">Priority</label><select className="field" value={adminForm.data.priority} onChange={e=>adminForm.setData('priority',e.target.value)}>{['low','medium','high','urgent'].map(s=><option key={s}>{s}</option>)}</select></div><button className="w-full rounded-xl bg-brand-600 py-3 text-sm font-bold text-white">Save changes</button></form>}
        {ticket.attachments?.length>0&&<div className="mt-5 border-t border-slate-100 pt-5"><h4 className="mb-3 text-sm font-bold">Attachments</h4>{ticket.attachments.map(a=><a key={a.id} href={`/attachments/${a.id}/download`} className="mb-2 block break-all text-xs font-semibold text-brand-700">{a.original_name}</a>)}</div>}
      </aside>
    </div>
  </AppLayout>;
}
