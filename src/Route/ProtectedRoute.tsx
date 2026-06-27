// src/routes/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../Helper/helper";

type Props = {
  children: React.ReactNode;
  allowedRole: "admin" | "user";
};

export default function ProtectedRoute({ children, allowedRole }: Props) {
  const { user, role, loading } = useAuth();

  if (loading) return <h2>Loading...</h2>;

  if (!user) return <Navigate to="/login" />;

  if (role !== allowedRole) return <Navigate to="/login" />;

  return children;
}