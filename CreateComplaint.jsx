import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Send } from "lucide-react";
import api from "../services/api";

const categories = ["Hostel","Classroom","Wi-Fi","Electricity","Water","Cleanliness","Library","Other"];
export default function CreateComplaint() {
  const [form,setForm] = useState({title:"",description:"",category:"Hostel",location:""});
  const [analysis,setAnalysis] = useState(null);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const navigate = useNavigate();
  async function analyze() {
    setBusy(true); setError("");
    try { const {data}=await api.post("/ai/analyze",form); setAnalysis(data); }
    catch(e){setError(e.response?.data?.message || "AI analysis failed");}
    finally{setBusy(false);}
  }
  async function submit(e) {
    e.preventDefault(); setError("");
    try {
      await api.post("/complaints",form);
      navigate("/complaints");
    } catch(e){setError(e.response?.data?.message || "Could not submit complaint");}
  }
  return <main className="container narrow"><div className="page-title"><p className="eyebrow">CAMPUS SUPPORT</p><h1>Report an Issue</h1><p>Tell us what happened. You can ask AI to analyze your complaint before submitting.</p></div>
    <form className="panel form-card" onSubmit={submit}>
      {error && <div className="alert">{error}</div>}
      <label>Complaint title<input required maxLength="120" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Wi-Fi not working in hostel"/></label>
      <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Hostel block, floor, classroom…"/></label>
      <label>Description<textarea required minLength="10" rows="5" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the problem and how it affects you"/></label>
      <button type="button" className="btn btn-ai" disabled={busy || form.description.length<10} onClick={analyze}><Sparkles size={18}/>{busy?"Analyzing…":"Analyze with AI"}</button>
      {analysis && <div className="ai-result"><h3><Sparkles size={18}/> AI Analysis</h3><p><b>Summary:</b> {analysis.summary}</p><p><b>Priority suggestion:</b> {analysis.priority}</p><p><b>Department:</b> {analysis.department}</p><p><b>Suggested solution:</b> {analysis.suggestedSolution}</p><small>AI suggestions may be inaccurate; the administration should verify them.</small></div>}
      <button className="btn btn-primary full"><Send size={17}/> Submit Complaint</button>
    </form>
  </main>;
}
