import React, { useState } from 'react';
import api from '../api';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:''});
  const [msg, setMsg] = useState('');

  const submit = async e => {
    e.preventDefault();
    try{
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      setMsg('Logged in. Visit Admin page.');
    }catch(err){
      setMsg('Login failed');
    }
  };

  return (
    <div>
      <h2>Admin Login</h2>
      <form onSubmit={submit} className="form">
        <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" required />
        <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" required />
        <button type="submit">Login</button>
        {msg && <p>{msg}</p>}
      </form>
    </div>
  );
}
