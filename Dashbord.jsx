import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, Clock3, CheckCircle2, Plus, Sparkles } from "lucide-react";
import api from "../services/api";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const user = JSON.parse(localStorage.getItem("campuscare_user") || "{}");
  useEffect(() => { api.get("/complaints/my").then(r=>setItems(r.data)).catch(()=>{}); }, []);
  const count = status => items.filter(x=>x.status===status).length;
  return <main className="container">
    <section className="welcome"><div><p className="eyebrow">STUDENT PORTAL</p><h1>Hello, {user.name || "Student"}!</h1><p>Report campus issues and follow their resolution.</p></div><Link className="btn btn-primary" to="/new"><Plus size={18}/> New Complaint</Link></section>
    <div className="stats">
      <Stat icon={<ClipboardList/>} label="Total Complaints" value={items.length}/>
      <Stat icon={<Clock3/>} label="Pending" value={count("Pending")}/>
      <Stat icon={<Sparkles/>} label="In Progress" value={count("In Progress")}/>
      <Stat icon={<CheckCircle2/>} label="Resolved" value={count("Resolved")}/>
    </div>
    <section className="panel"><div className="section-head"><h2>Recent Complaints</h2><Link to="/complaints">View all</Link></div>
      {items.length ? <ComplaintList items={items.slice(0,5)}/> : <Empty text="No complaints yet. Report your first campus issue."/>}
    </section>
  </main>;
}
function Stat({icon,label,value}) { return <div className="panel stat"><div className="stat-icon">{icon}</div><span>{label}</span><strong>{value}</strong></div>; }
function ComplaintList({items}) { return <div className="complaint-list">{items.map(x=><article className="complaint-row" key={x._id}><div><strong>{x.title}</strong><p className="muted">{x.category} · {new Date(x.createdAt).toLocaleDateString()}</p></div><span className={`status ${x.status.replace(" ","-").toLowerCase()}`}>{x.status}</span></article>)}</div>; }
function Empty({text}) { return <div className="empty"><ClipboardList/><p>{text}</p></div>; }
