import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/api";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setError("");
        setLoading(true);
        try {
            const data = await loginUser(formData);
            setMessage(data.message);
            login(data.token, data.role);
            setFormData({
                email: "",
                password: "",
            });
            setLoading(false);
            if (data.role === "student") {
                navigate("/student-dashboard");
            } else {
                navigate("/officer-dashboard");
            }
        } catch (err) {
            setLoading(false);
            setError(err.message || "Could not connect to server");
            console.log(err);
        }
    }

    function handleChange(event) {
        const fieldName = event.target.name;
        const fieldValue = event.target.value;
        setFormData({
            ...formData,
            [fieldName]: fieldValue,
        });
    }

    return (
        <div className="auth-form">
            <h2 className="page-title">Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        onChange={handleChange} 
                        value={formData.email}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        onChange={handleChange} 
                        value={formData.password}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
            {message && <div className="message-success">{message}</div>}
            {error && <div className="message-error">{error}</div>}
            <p className="auth-link">
                Don't have an account? <Link to="/register">Register here</Link>
            </p>
        </div>
    );
}

export default Login;