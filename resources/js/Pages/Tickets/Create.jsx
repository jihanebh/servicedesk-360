import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Create({ categories }) {
  const { data, setData, post, processing, errors, progress } = useForm({ title:'', description:'', category_id:'', priority:'medium', attachments:[] });
  const submit = e => { e.preventDefault(); post('/tickets', { forceFormData: true }); };
  return <AppLayout title="Create ticket"><Head title="Create ticket"/><div className="mx-auto max-w-3xl"><div className="mb-6"><Link href="/tickets" className="text-sm font-bold text-brand-700">← Back to tickets</Link><h2 className="mt-3 text-2xl font-black">Create a support ticket</h2><p className="mt-1 text-sm text-slate-400">Describe the issue so our team can help you.</p></div>
    <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div><label className="field-label">Ticket title</label><input className="field" value={data.title} onChange={e=>setData('title',e.target.value)} placeholder="Example: I cannot access my account"/>{errors.title&&<p className="error">{errors.title}</p>}</div>
      <div className="grid gap-4 md:grid-cols-2"><div><label className="field-label">Category</label><select className="field" value={data.category_id} onChange={e=>setData('category_id',e.target.value)}><option value="">Select a category</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>{errors.category_id&&<p className="error">{errors.category_id}</p>}</div><div><label className="field-label">Priority</label><select className="field" value={data.priority} onChange={e=>setData('priority',e.target.value)}>{['low','medium','high','urgent'].map(p=><option key={p} value={p}>{p.toUpperCase()}</option>)}</select></div></div>
      <div><label className="field-label">Description</label><textarea rows="6" className="field" value={data.description} onChange={e=>setData('description',e.target.value)} placeholder="Explain what happened and what you expected..."/>{errors.description&&<p className="error">{errors.description}</p>}</div>
      <div><label className="field-label">Attachments (optional, max 5 MB each)</label><input className="field" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.txt" onChange={e=>setData('attachments',Array.from(e.target.files))}/>{errors.attachments&&<p className="error">{errors.attachments}</p>}{progress&&<div className="mt-2 text-xs text-brand-700">Uploading: {progress.percentage}%</div>}</div>
      <div className="flex justify-end gap-3"><Link href="/tickets" className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-500">Cancel</Link><button disabled={processing} className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white">Submit ticket</button></div>
    </form></div></AppLayout>;
}
