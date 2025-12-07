import React, { useState } from 'react';
import api from '../api';

export default function Contact(){
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:''});
  const [msg, setMsg] = useState('');

  const submit = async e => {
    e.preventDefault();
    try{
      await api.post('/inquiries', form);
      setMsg('Inquiry submitted — thank you!');
      setForm({ name:'', email:'', subject:'', message:''});
    }catch(err){
      setMsg('Error submitting');
    }
  };

  return (
    <div>
      <h2>Contact Us</h2>
      <form onSubmit={submit} className="form">
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" required />
        <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" required />
        <input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Subject" />
        <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Message" required />
        <button type="submit">Send</button>
        {msg && <p>{msg}</p>}
      </form>
    </div>
  );
}
