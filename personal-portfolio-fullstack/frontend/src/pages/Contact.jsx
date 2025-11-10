import React, { useState } from "react";
import api from "../services/api";

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const res = await api.post("/contact", form);
      setStatus({ type: 'success', text: 'Message sent!' });
      setForm({name:'',email:'',message:''});
    }catch(err){
      setStatus({ type: 'error', text: err?.response?.data?.message || 'Error sending message' });
    }
  };

  return (
    <section>
      <h1>Contact</h1>
      <form onSubmit={handleSubmit} style={{maxWidth:600}}>
        <div>
          <label>Name</label><br/>
          <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
        </div>
        <div>
          <label>Email</label><br/>
          <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        </div>
        <div>
          <label>Message</label><br/>
          <textarea value={form.message} onChange={e=>setForm({...form, message:e.target.value})} required/>
        </div>
        <button type="submit">Send</button>
      </form>

      {status && <p style={{color: status.type==='error' ? 'red' : 'green'}}>{status.text}</p>}
    </section>
  );
}
