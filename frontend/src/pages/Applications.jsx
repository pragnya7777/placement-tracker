import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
    getApplications,
    updateApplicationStatus,
    deleteApplication,
} from "../services/api";

function Applications() {
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [statusUpdates, setStatusUpdates] = useState({});
    const { auth, logout } = useAuth();
    const role = auth.role;
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    useEffect(() => {
        async function fetchApplications() {
            setError("");
            setMessage("");
            try {
                const data = await getApplications();
                // Ensure data is an array
                setApplications(Array.isArray(data) ? data : []);
                if (data.length === 0) {
                    setMessage("No applications found.");
                }
            } catch (err) {
                if (err.message === "jwt expired") {
                    logout();
                    setError("Session expired. Please login again.");
                    return;
                }
                setError(err.message);
                console.error(err);
            }
        }
        fetchApplications();
    }, [logout]);

    function handleStatusChange(applicationId, newStatus) {
        setStatusUpdates(previous => ({
            ...previous,
            [applicationId]: newStatus
        }));
    }

    async function updateStatus(applicationId) {
        try {
            const data = await updateApplicationStatus(
                applicationId,
                statusUpdates[applicationId]
            );
            setApplications(previous =>
                previous.map(application =>
                    application._id === data._id ? data : application
                )
            );
            setError("");
            setMessage("Application status updated successfully.");
            setStatusUpdates(previous => {
                const updated = { ...previous };
                delete updated[applicationId];
                return updated;
            });
        } catch (err) {
            if (err.message === "jwt expired") {
                logout();
                setError("Session expired. Please login again.");
                return;
            }
            setError(err.message);
            console.error(err);
        }
    }

    async function handleDeleteApplication(applicationId) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );
        if (!confirmDelete) return;
        try {
            await deleteApplication(applicationId);
            const updatedApplications = applications.filter(
                application => application._id !== applicationId
            );
            setApplications(updatedApplications);
            setError("");
            if (updatedApplications.length === 0) {
                setMessage("No applications found.");
            } else {
                setMessage("Application deleted successfully.");
            }
        } catch (err) {
            if (err.message === "jwt expired") {
                logout();
                setError("Session expired. Please login again.");
                return;
            }
            setError(err.message);
            console.error(err);
        }
    }

    const filteredApplications = applications.filter(application => {
        // Add null checks here too
        const company = application?.drive?.company?.name?.toLowerCase() || "";
        const student = application?.student?.name?.toLowerCase() || "";
        const matchesSearch = role === "student"
            ? company.includes(search.toLowerCase())
            : company.includes(search.toLowerCase()) || student.includes(search.toLowerCase());
        const matchesStatus = statusFilter === "All" || application?.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getStatusClass = (status) => {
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
        return `status ${statusMap[status] || "status-applied"}`;
    };

    return (
        <div>
            <h2 className="page-title">Applications</h2>
            <div className="search-filter">
                <input
                    type="text"
                    placeholder={role === "student" ? "Search by company..." : "Search by company or student..."}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="OA">OA</option>
                    <option value="Interview">Interview</option>
                    <option value="HR">HR</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>
            {error && <div className="message-error">{error}</div>}
            {message && <div className="message-success">{message}</div>}
            
            {filteredApplications.length === 0 && !error && applications.length > 0 && (
                <p style={{ textAlign: 'center', color: '#8a7a7a' }}>No matching applications found.</p>
            )}
            
            {filteredApplications.length === 0 && !error && applications.length === 0 && (
                <p style={{ textAlign: 'center', color: '#8a7a7a', padding: '40px 0' }}>
                    No applications found.
                </p>
            )}

            {filteredApplications.map((application) => {
                // Null safe data extraction
                const companyName = application?.drive?.company?.name || 'Unknown Company';
                const driveRole = application?.drive?.role || 'Unknown Role';
                const drivePackage = application?.drive?.package || 'N/A';
                const driveLocation = application?.drive?.location || 'N/A';
                const driveEligibility = application?.drive?.eligibility || 'N/A';
                const driveDeadline = application?.drive?.deadline ? new Date(application.drive.deadline).toLocaleDateString() : 'N/A';
                const status = application?.status || 'Applied';
                const appliedDate = application?.appliedDate ? new Date(application.appliedDate).toLocaleDateString() : 'N/A';
                const resume = application?.resume || null;
                const resumeFileName = application?.resumeFileName || '';

                // Student details (only for officer)
                const studentName = application?.student?.name || 'Unknown Student';
                const studentEmail = application?.student?.email || 'N/A';
                const studentRole = application?.student?.role || 'N/A';

                return (
                    <div className="application-card" key={application._id || Math.random()}>
                        <h2>{companyName}</h2>
                        <p><strong>Role:</strong> {driveRole}</p>
                        <p><strong>Package:</strong> {drivePackage}</p>
                        <p><strong>Location:</strong> {driveLocation}</p>
                        <p><strong>Eligibility:</strong> {driveEligibility}</p>
                        <p><strong>Deadline:</strong> {driveDeadline}</p>
                        <p>
                            <strong>Status:</strong>
                            <span className={getStatusClass(status)}>
                                {status}
                            </span>
                        </p>
                        <p><strong>Applied On:</strong> {appliedDate}</p>
                        {resume && (
                            <p><strong>Resume:</strong> <span style={{ color: '#6a4a4a' }}>{resumeFileName || 'Uploaded'}</span></p>
                        )}
                        {role === "placement_officer" && (
                            <>
                                <hr style={{ border: '1px solid #f0e0e0', margin: '15px 0' }} />
                                <h3 style={{ color: '#6a4a4a', marginBottom: '12px' }}>Student Details</h3>
                                <p><strong>Name:</strong> {studentName}</p>
                                <p><strong>Email:</strong> {studentEmail}</p>
                                <p><strong>Role:</strong> {studentRole}</p>
                                <div className="actions">
                                    <select
                                        className="form-group"
                                        style={{ width: 'auto', padding: '10px 16px' }}
                                        value={statusUpdates[application._id] || status}
                                        onChange={(e) => handleStatusChange(application._id, e.target.value)}
                                    >
                                        <option value="Applied">Applied</option>
                                        <option value="OA">OA</option>
                                        <option value="Interview">Interview</option>
                                        <option value="HR">HR</option>
                                        <option value="Offer">Offer</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                    <button
                                        className="btn btn-primary"
                                        disabled={!statusUpdates[application._id] || statusUpdates[application._id] === status}
                                        onClick={() => updateStatus(application._id)}
                                    >
                                        Update Status
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDeleteApplication(application._id)}
                                    >
                                        Delete Application
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

export default Applications;