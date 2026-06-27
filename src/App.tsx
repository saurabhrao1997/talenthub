// src/App.tsx
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminDashboard from "./Pages/AdminDashborad";
import Login from "./Pages/Login";
import Signup from "./Pages/Register";
import UserDashboard from "./Pages/UserDashboard";
import ProtectedRoute from "./Route/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRole="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}