import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashbord.jsx";
import CreateComplaint from "./pages/CreateComplaint.jsx";
import MyComplaints from "./pages/MyComplaints.jsx";
import AdminDashboard from "./pages/AdminDashbord.jsx";

function Guard({children,admin=false}) {
  const token=localStorage.getItem("campuscare_token");
  const user=JSON.parse(localStorage.getItem("campuscare_user")||"null");
  if(!token||!user)return <Navigate to="/login" replace/>;
  if(admin&&user.role!=="admin")return <Navigate to="/dashboard" replace/>;
  return children;
}
export default function App(){
  return <><Navbar/><Routes>
    <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/dashboard" element={<Guard><Dashboard/></Guard>}/>
    <Route path="/new" element={<Guard><CreateComplaint/></Guard>}/>
    <Route path="/complaints" element={<Guard><MyComplaints/></Guard>}/>
    <Route path="/admin" element={<Guard admin><AdminDashboard/></Guard>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes><footer>CampusCare AI · Making campus support more transparent</footer></>;
}
