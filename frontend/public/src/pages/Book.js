import React, { useState } from 'react';
import api from '../api';

export default function Book(){
  const [form, setForm] = useState({ name:'', email:'', phone:'', date:'', time:'', notes:''});
  const [msg, setMsg] = useState('');

  const submit = async e => {
    e.preventDefault();
    try{
      await api.post('/appointments', form);
      setMsg('Appointment requested — we will contact you!');
      setForm({ name:'', email:'', phone:'', date:'', time:'', notes:''});
    }catch(err){
      setMsg('Error submitting');
    }
  };

  return (
    <div>
      <h2>Book an Appointment</h2>
      <form onSubmit={submit} className="form">
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name" required />
        <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" required />
        <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Phone" />
        <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required/>
        <input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})} required/>
        <textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Notes" />
        <button type="submit">Request</button>
        {msg && <p>{msg}</p>}
      </form>
    </div>
  );
}
