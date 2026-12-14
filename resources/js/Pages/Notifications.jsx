import React, { useEffect, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function Notifications() {
  const [items, setItems] = useState([]);
  useEffect(() => { fetch('/notifications/data', {headers:{'Accept':'application/json'}}).then(r=>r.json()).then(setItems).catch(()=>setItems([])); }, []);
  return <AppLayout title="Notifications"><Head title="Notifications"/><div className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="text-xl font-black">Notifications</h2><div className="mt-5 space-y-3">{items.map(n=><div key={n.id} className="rounded-xl bg-slate-50 p-4"><div className="font-bold">{n.data?.event || 'Update'}</div><p className="mt-1 text-sm text-slate-500">{n.data?.ticket_number} · {n.data?.title}</p>{!n.read_at&&<button onClick={()=>router.post(`/notifications/${n.id}/read`)} className="mt-2 text-xs font-bold text-brand-700">Mark as read</button>}</div>)}{items.length===0&&<p className="text-sm text-slate-400">You have no notifications yet.</p>}</div></div></AppLayout>;
}
