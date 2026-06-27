// src/pages/AdminDashboard.tsx
import { useAuth } from "../Helper/helper";

export default function AdminDashboard() {
  const { logout } = useAuth();

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}