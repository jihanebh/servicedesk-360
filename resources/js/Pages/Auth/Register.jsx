import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
  const { data, setData, post, processing, errors } = useForm({ name: '', email: '', password: '', password_confirmation: '' });
  const submit = e => { e.preventDefault(); post('/register'); };
  return <><Head title="Create account"/><div className="grid min-h-screen place-items-center bg-[#f5f8f7] px-4"><form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft"><h1 className="text-2xl font-black">Create your account</h1><p className="mb-7 mt-2 text-sm text-slate-400">Customer accounts are created with standard access.</p>
    {['name','email','password','password_confirmation'].map(field=><div key={field} className="mb-4"><label className="field-label">{field.replace('_',' ').replace(/\b\w/g,c=>c.toUpperCase())}</label><input className="field" type={field.includes('password')?'password':field==='email'?'email':'text'} value={data[field]} onChange={e=>setData(field,e.target.value)} required/>{errors[field]&&<p className="error">{errors[field]}</p>}</div>)}
    <button disabled={processing} className="w-full rounded-xl bg-brand-600 py-3.5 font-bold text-white">Create account</button><p className="mt-5 text-center text-sm text-slate-500">Already registered? <Link href="/login" className="font-bold text-brand-700">Sign in</Link></p></form></div></>;
}
