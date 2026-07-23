import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getStudentDashboard } from "../services/api";

function StudentDashboard() {
    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");
    const { logout } = useAuth();

    useEffect(() => {
        async function fetchDashboard() {
            try {
                const data = await getStudentDashboard();
                setStats(data);
            } catch (err) {
                if (err.message === "jwt expired") {
                    logout();
                    setError("Session expired. Please login again.");
                    return;
                }
                setError(err.message);
            }
        }
        fetchDashboard();
    }, [logout]);

    if (error) return <h2 className="page-title" style={{ color: '#8a4a4a' }}>{error}</h2>;
    if (!stats) return <h2 className="page-title">Loading...</h2>;

    return (
        <>
            <h1 className="page-title">Student Dashboard</h1>
            <div className="dashboard-stats">
                <div className="stat-card">
                    <h3>{stats.totalApplications}</h3>
                    <p>Total Applications</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.applied}</h3>
                    <p>Applied</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.oa}</h3>
                    <p>OA</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.interview}</h3>
                    <p>Interview</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.hr}</h3>
                    <p>HR</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.offer}</h3>
                    <p>Offers</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.rejected}</h3>
                    <p>Rejected</p>
                </div>
            </div>
            <h2 style={{ color: '#6a4a4a', marginBottom: '20px' }}>Recent Applications</h2>
            {stats.recentApplications.map((application) => (
                <div className="application-card" key={application._id}>
                    <p><strong>{application.drive.company.name}</strong></p>
                    <p>{application.drive.role}</p>
                    <p>
                        <span className={(() => {
                            const statusMap = {
                                "Applied": "status-applied",
                                "Shortlisted": "status-shortlisted",
                                "Interview": "status-interview",
                                "Selected": "status-selected",
                                "Rejected": "status-rejected",
                                "OA": "status-oa",
                                "HR": "status-hr",
                                "Offer": "status-offer"
                            };
                            return `status ${statusMap[application.status] || "status-applied"}`;
                        })()}>
                            {application.status}
                        </span>
                    </p>
                </div>
            ))}
        </>
    );
}

export default StudentDashboard;