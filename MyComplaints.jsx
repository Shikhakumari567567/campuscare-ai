import { useEffect, useState } from "react";
import api from "../services/api";

export default function MyComplaints() {
  const [items,setItems]=useState([]);
  const [error,setError]=useState("");
  useEffect(()=>{api.get("/complaints/my").then(r=>setItems(r.data)).catch(e=>setError(e.response?.data?.message||"Unable to load complaints"));},[]);
  return <main className="container"><div className="page-title"><p className="eyebrow">STUDENT PORTAL</p><h1>My Complaints</h1><p>Track the status and updates of your submitted issues.</p></div>{error&&<div className="alert">{error}</div>}
    <section className="panel">{items.length?items.map(x=><article className="complaint-card" key={x._id}><div className="section-head"><h3>{x.title}</h3><span className={`status ${x.status.replace(" ","-").toLowerCase()}`}>{x.status}</span></div><p className="muted">{x.category} · {x.location || "Location not provided"} · {new Date(x.createdAt).toLocaleString()}</p><p>{x.description}</p>{x.aiAnalysis?.summary&&<div className="ai-note"><b>AI Summary:</b> {x.aiAnalysis.summary}</div>}</article>):<div className="empty"><p>No complaints submitted yet.</p></div>}</section>
  </main>;
}
