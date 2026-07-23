import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { auth, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <NavLink to="/" end>Home</NavLink>
            {!auth.token ? (
                <>
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/register">Register</NavLink>
                </>
            ) : (
                <>
                    {auth.role === "student" && (
                        <NavLink to="/student-dashboard">Dashboard</NavLink>
                    )}
                    {auth.role === "placement_officer" && (
                        <NavLink to="/officer-dashboard">Dashboard</NavLink>
                    )}
                    <NavLink to="/drives">Drives</NavLink>
                    <NavLink to="/applications">Applications</NavLink>
                    <button onClick={handleLogout}>Logout</button>
                </>
            )}
        </nav>
    );
}

export default Navbar;