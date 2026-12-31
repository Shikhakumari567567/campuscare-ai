import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault(); setError("");
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("campuscare_token", data.token);
      localStorage.setItem("campuscare_user", JSON.stringify(data.user));
      navigate(data.user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) { setError(err.response?.data?.message || "Login failed"); }
  }
  return <div className="auth-wrap"><form className="panel auth-card" onSubmit={submit}>
    <h1>Welcome back</h1><p className="muted">Sign in to CampusCare AI</p>
    {error && <div className="alert">{error}</div>}
    <label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    <label>Password<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
    <button className="btn btn-primary full">Login</button>
    <p className="muted">New student? <Link to="/register">Create account</Link></p>
  </form></div>;
}
