import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SessionForm from "./pages/SessionForm.jsx";

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
export default function App() {
  const { user } = useAuth();
  return <Routes>
    <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
    <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
    <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
    <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
    <Route path="/sessions/new" element={<Protected><SessionForm /></Protected>} />
    <Route path="/sessions/:id/edit" element={<Protected><SessionForm /></Protected>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}