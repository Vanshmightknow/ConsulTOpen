import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Admin(){
  const [inquiries, setInquiries] = useState([]);
  useEffect(()=>{
    const load = async ()=>{
      try{
        const token = localStorage.getItem('token');
        const res = await api.get('/inquiries', { headers: { Authorization: 'Bearer ' + token }});
        setInquiries(res.data);
      }catch(err){
        console.error(err);
      }
    };
    load();
  },[]);
  return (
    <div>
      <h2>Admin — Inquiries</h2>
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Date</th></tr></thead>
        <tbody>
          {inquiries.map(i=>(
            <tr key={i._id}>
              <td>{i.name}</td>
              <td>{i.email}</td>
              <td>{i.subject}</td>
              <td>{i.message}</td>
              <td>{new Date(i.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Tip: create an admin user via /api/auth/register or by modifying the MongoDB user `role` to 'admin'.</p>
    </div>
  );
}
