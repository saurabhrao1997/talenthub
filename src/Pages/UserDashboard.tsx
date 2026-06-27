// src/pages/UserDashboard.tsx
import { useAuth } from "../Helper/helper";

export default function UserDashboard() {
  const { logout } = useAuth();

  return (
    <div>
      <h1>User Dashboard</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}