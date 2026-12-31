import { Link, useNavigate } from "react-router-dom";
import { LogOut, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("campuscare_user") || "null");
  function logout() {
    localStorage.removeItem("campuscare_token");
    localStorage.removeItem("campuscare_user");
    navigate("/login");
  }
  return <header className="navbar">
    <Link className="brand" to="/"><ShieldCheck size={25}/> CampusCare <span>AI</span></Link>
    <nav>{user && <><Link to="/dashboard">Dashboard</Link><Link to="/complaints">My Complaints</Link>{user.role === "admin" && <Link to="/admin">Admin</Link>}<button className="btn btn-outline" onClick={logout}><LogOut size={16}/> Logout</button></>}</nav>
  </header>;
}
