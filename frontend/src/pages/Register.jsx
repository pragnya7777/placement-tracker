import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "student"
    });
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const fieldName = event.target.name;
        const fieldValue = event.target.value;
        setFormData({
            ...formData,
            [fieldName]: fieldValue,
        })
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);
        try {
            const data = await registerUser(formData);
            setMessage(data.message);
            setFormData({
                name: "",
                email: "",
                password: "",
                role: "student",
            });
            setLoading(false);
        } catch (err) {
            setLoading(false);
            setError(err.message);
            console.log(err);
        }
    }

    return (
        <div className="auth-form">
            <h2 className="page-title">Create an Account</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name:</label>
                    <input 
                        id="name" 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input 
                        id="email" 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input 
                        id="password" 
                        name="password" 
                        type="password" 
                        value={formData.password} 
                        onChange={handleChange}
                        required
                        minLength="6"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="role">Role:</label>
                    <select id="role" name="role" value={formData.role} onChange={handleChange}>
                        <option value="student">Student</option>
                        <option value="placement_officer">Placement Officer</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Creating Account..." : "Create Account"}
                </button>
            </form>
            {message && <div className="message-success">{message}</div>}
            {error && <div className="message-error">{error}</div>}
            <p className="auth-link">
                Already have an account? <Link to="/login">Login here</Link>
            </p>
        </div>
    )
}

export default Register;