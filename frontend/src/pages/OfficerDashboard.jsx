import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getOfficerDashboard } from "../services/api";

function OfficerDashboard() {
    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");
    const { logout } = useAuth();

    useEffect(() => {
        async function fetchDashboard() {
            try {
                const data = await getOfficerDashboard();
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
            <h1 className="page-title">Officer Dashboard</h1>
            <div className="dashboard-stats">
                <div className="stat-card">
                    <h3>{stats.totalStudents}</h3>
                    <p>Total Students</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.totalCompanies}</h3>
                    <p>Total Companies</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.totalDrives}</h3>
                    <p>Total Drives</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.totalApplications}</h3>
                    <p>Total Applications</p>
                </div>
            </div>
            <h2 style={{ color: '#6a4a4a', marginBottom: '20px' }}>Recent Applications</h2>
            {stats.recentApplications.map((application) => (
                <div className="application-card" key={application._id}>
                    <p><strong>{application.student.name}</strong></p>
                    <p>{application.drive.company.name}</p>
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

export default OfficerDashboard;