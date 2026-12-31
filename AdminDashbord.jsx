import { useEffect, useState } from "react";
import api from "../services/api";

const statuses=["Pending","In Progress","Resolved"];
export default function AdminDashboard() {
  const [items,setItems]=useState([]);
  const [error,setError]=useState("");
  async function load(){try{const {data}=await api.get("/complaints");setItems(data);}catch(e){setError(e.response?.data?.message||"Admin access required. Set your account role to admin in MongoDB.");}}
  useEffect(()=>{load();},[]);
  async function update(id,status){try{await api.patch(`/complaints/${id}/status`,{status});await load();}catch(e){setError(e.response?.data?.message||"Update failed");}}
  return <main className="container"><div className="page-title"><p className="eyebrow">ADMIN PANEL</p><h1>Complaint Management</h1><p>Review campus issues and update their resolution status.</p></div>{error&&<div className="alert">{error}</div>}
    <section className="panel"><div className="admin-table">{items.map(x=><article className="complaint-card" key={x._id}><div className="section-head"><h3>{x.title}</h3><span className={`status ${x.priority.toLowerCase()}`}>{x.priority} Priority</span></div><p className="muted">{x.category} · {x.location||"No location"} · By {x.user?.name} ({x.user?.email})</p><p>{x.description}</p>{x.aiAnalysis?.summary&&<p className="ai-note"><b>AI:</b> {x.aiAnalysis.summary} · Suggested department: {x.aiAnalysis.department}</p>}<label>Update status<select value={x.status} onChange={e=>update(x._id,e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label></article>)}</div>{!items.length&&!error&&<p className="muted">No complaints available.</p>}</section>
  </main>;
}
