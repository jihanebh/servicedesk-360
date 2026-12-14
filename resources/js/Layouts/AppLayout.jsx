import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { LayoutDashboard, Ticket, PlusCircle, BarChart3, Users, LogOut, Headset, Bell } from 'lucide-react';

export default function AppLayout({ children, title = 'Dashboard' }) {
  const { auth, flash } = usePage().props;
  const user = auth?.user;
  const nav = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Tickets', href: '/tickets', icon: Ticket },
    { label: 'New ticket', href: '/tickets/create', icon: PlusCircle },
    ...(user?.role === 'admin' ? [{ label: 'Reports', href: '/reports', icon: BarChart3 }] : []),
  ];
  return <div className="min-h-screen bg-[#f5f8f7] text-[#183b36] md:flex">
    <aside className="w-full border-r border-[#e4eeeb] bg-white p-5 md:min-h-screen md:w-64">
      <Link href="/dashboard" className="mb-9 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white"><Headset size={21}/></div>
        <div><div className="font-extrabold tracking-tight">ServiceDesk <span className="text-brand-600">360</span></div><div className="text-xs text-slate-400">Support workspace</div></div>
      </Link>
      <div className="mb-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</div>
      <nav className="flex gap-1 overflow-x-auto md:block">
        {nav.map(item => <Link key={item.href} href={item.href} className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${typeof window !== 'undefined' && window.location.pathname === item.href ? 'bg-brand-50 text-brand-700' : 'text-slate-500 hover:bg-slate-50 hover:text-brand-700'}`}><item.icon size={18}/>{item.label}</Link>)}
      </nav>
      <div className="mt-8 rounded-2xl bg-brand-50 p-4">
        <div className="mb-1 text-sm font-bold text-brand-900">Need assistance?</div>
        <p className="text-xs leading-5 text-brand-700">Create a ticket and our support team will help you.</p>
      </div>
      <div className="mt-8 border-t border-slate-100 pt-4">
        <div className="mb-3 text-sm font-bold">{user?.name}</div>
        <div className="mb-3 text-xs capitalize text-slate-400">{user?.role}</div>
        <button onClick={() => router.post('/logout')} className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-red-600"><LogOut size={16}/> Sign out</button>
      </div>
    </aside>
    <main className="min-w-0 flex-1">
      <header className="flex items-center justify-between border-b border-[#e4eeeb] bg-white px-5 py-5 md:px-9">
        <div><div className="text-xs font-semibold uppercase tracking-widest text-brand-600">Service workspace</div><h1 className="mt-1 text-xl font-extrabold">{title}</h1></div>
        <Link href="/notifications" className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-brand-50"><Bell size={18}/></Link>
      </header>
      <div className="p-5 md:p-9">
        {flash?.success && <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{flash.success}</div>}
        {flash?.error && <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{flash.error}</div>}
        {children}
      </div>
    </main>
  </div>;
}
