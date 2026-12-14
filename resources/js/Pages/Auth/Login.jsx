import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Headset } from 'lucide-react';

export default function Login() {
  const { data, setData, post, processing, errors } = useForm({ email: '', password: '', remember: false });
  const submit = e => { e.preventDefault(); post('/login'); };
  return <><Head title="Sign in"/><div className="grid min-h-screen place-items-center bg-[#f5f8f7] px-4"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-white bg-white p-8 shadow-soft"><div className="mb-7 text-center"><div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white"><Headset/></div><h1 className="text-2xl font-black">Welcome back</h1><p className="mt-2 text-sm text-slate-400">Sign in to your ServiceDesk workspace</p></div>
    <label className="field-label">Email address</label><input className="field" type="email" value={data.email} onChange={e=>setData('email',e.target.value)} required/>{errors.email&&<p className="error">{errors.email}</p>}
    <label className="field-label mt-4">Password</label><input className="field" type="password" value={data.password} onChange={e=>setData('password',e.target.value)} required/>{errors.password&&<p className="error">{errors.password}</p>}
    <label className="mt-4 flex items-center gap-2 text-sm text-slate-500"><input type="checkbox" checked={data.remember} onChange={e=>setData('remember',e.target.checked)}/> Remember me</label>
    <button disabled={processing} className="mt-6 w-full rounded-xl bg-brand-600 py-3.5 font-bold text-white disabled:opacity-50">Sign in</button>
    <p className="mt-6 text-center text-sm text-slate-500">No account? <Link href="/register" className="font-bold text-brand-700">Create one</Link></p></form></div></>;
}
