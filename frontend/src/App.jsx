import RoleFeatures from "./components/RoleFeatures.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Drives from "./pages/Drives.jsx";
import Applications from "./pages/Applications.jsx";
import { useAuth } from "./context/AuthContext";
import StudentDashboard from "./pages/StudentDashboard";
import OfficerDashboard from "./pages/OfficerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import "./App.css";

function App() {
  const { auth } = useAuth();
  return (
    <div className="app-container">
      <div className="app-header">
        <h1>College Placement Management System</h1>
        <p>Frontend connected to our MERN placement backend.</p>
      </div>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/register"
            element={<Register />}
          />
          <Route
            path="/login"
            element={<Login />}
          />
          <Route
            path="/drives"
            element={
              <ProtectedRoute><Drives role={auth.role} /></ProtectedRoute>
            }
          />
          <Route
            path="/applications"
            element={
              <ProtectedRoute><Applications /></ProtectedRoute>
            }
          />
          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="student">
                  <StudentDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/officer-dashboard"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="placement_officer">
                  <OfficerDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;