import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";
export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function signOut() { logout(); navigate("/login"); }
  return <div className="shell">
    <header className="topbar"><Link className="brand" to="/dashboard">📚 Smart Study Planner</Link>
      <div className="user-area"><span>Hi, {user?.name}</span><button className="secondary small" onClick={signOut}>Logout</button></div>
    </header>
    <main className="container">{children}</main>
  </div>;
}