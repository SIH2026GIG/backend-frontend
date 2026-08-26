import { Navigate } from "react-router-dom";

export default function RequireAdminAuth({ children }) {
  const isAuthed = sessionStorage.getItem("aasra_admin_auth") === "true";
  return isAuthed ? children : <Navigate to="/admin-login" replace />;
}
