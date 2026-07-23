import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RoleRoute({ allowedRole, children }) {
    const { auth } = useAuth();

    if (auth.role !== allowedRole) {
        if (auth.role === "student") {
            return <Navigate to="/student-dashboard" replace />;
        }
        if (auth.role === "placement_officer") {
            return <Navigate to="/officer-dashboard" replace />;
        }
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default RoleRoute;