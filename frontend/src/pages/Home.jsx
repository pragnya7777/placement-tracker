import { useAuth } from "../context/AuthContext";
import RoleFeatures from "../components/RoleFeatures";
import { Link } from "react-router-dom";

function Home() {
    const { auth } = useAuth();

    return (
        <div>
            <div className="home-hero">
                <div className="home-hero-content">
                    <h1 className="page-title">Welcome to Placement Portal</h1>
                    <p className="home-subtitle">
                        Your gateway to career opportunities and placement management
                    </p>
                    {!auth.token ? (
                        <div className="home-cta">
                            <Link to="/login" className="btn btn-primary">Login</Link>
                            <Link to="/register" className="btn btn-secondary">Register</Link>
                        </div>
                    ) : (
                        <div className="home-cta">
                            <Link to={auth.role === "student" ? "/student-dashboard" : "/officer-dashboard"} className="btn btn-primary">
                                Go to Dashboard
                            </Link>
                            <Link to="/drives" className="btn btn-secondary">View Drives</Link>
                        </div>
                    )}
                </div>
            </div>
            <RoleFeatures role={auth.role} />
        </div>
    );
}

export default Home;