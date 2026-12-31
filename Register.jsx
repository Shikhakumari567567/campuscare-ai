import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault(); setError("");
    try {
      const { data } = await api.post("/auth/register", form);
      localStorage.setItem("campuscare_token", data.token);
      localStorage.setItem("campuscare_user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) { setError(err.response?.data?.message || "Registration failed"); }
  }
  return <div className="auth-wrap"><form className="panel auth-card" onSubmit={submit}>
    <h1>Create account</h1><p className="muted">Join CampusCare AI</p>
    {error && <div className="alert">{error}</div>}
    <label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
    <label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    <label>Password (minimum 6 characters)<input type="password" minLength="6" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
    <button className="btn btn-primary full">Register</button>
    <p className="muted">Already registered? <Link to="/login">Login</Link></p>
  </form></div>;
}
