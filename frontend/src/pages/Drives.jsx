import { useState, useEffect } from 'react';
import { useAuth } from "../context/AuthContext";
import {
    getDrives,
    getCompanies,
    applyToDrive,
    createDrive,
    updateDrive,
    deleteDrive,
} from "../services/api";

function Drives({ role }) {
    const { auth, logout } = useAuth();
    const [drives, setDrives] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [applying, setApplying] = useState(null);
    const [resumeFile, setResumeFile] = useState(null);
    const [showCompanyForm, setShowCompanyForm] = useState(false);
    const [newCompany, setNewCompany] = useState({
        name: "",
        description: "",
        industry: "",
        location: ""
    });

    const initialDriveForm = {
        company: "",
        role: "",
        package: "",
        location: "",
        deadline: "",
        eligibility: "",
        description: "",
        requiresResume: false
    };
    const [driveForm, setDriveForm] = useState(initialDriveForm);
    const [editingDrive, setEditingDrive] = useState(null);

    useEffect(() => {
        async function fetchDrives() {
            setError("");
            setMessage("");
            setLoading(true);
            try {
                const data = await getDrives();
                setDrives(Array.isArray(data) ? data : []);
                if (data.length === 0) {
                    setMessage("No placement Drives found");
                }
                setLoading(false);
            } catch (err) {
                setLoading(false);
                setError(err.message);
                console.error(err);
            }
        }
        fetchDrives();
    }, []);

    useEffect(() => {
        async function fetchCompaniesData() {
            try {
                const data = await getCompanies();
                setCompanies(Array.isArray(data) ? data : []);
            } catch (err) {
                setError(err.message);
                console.error(err);
            }
        }
        fetchCompaniesData();
    }, []);

    async function handleCreateCompany(event) {
        event.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/company', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(newCompany)
            });
            const data = await response.json();
            if (response.ok) {
                setCompanies([...companies, data]);
                setNewCompany({ name: "", description: "", industry: "", location: "" });
                setShowCompanyForm(false);
                setMessage("Company created successfully!");
                setLoading(false);
            } else {
                setError(data.message || "Failed to create company");
                setLoading(false);
            }
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    }

    async function handleApply(driveId) {
        setMessage("");
        setError("");
        setApplying(driveId);
        try {
            const drive = drives.find(d => d._id === driveId);
            let fileToUpload = null;
            if (drive?.requiresResume && resumeFile) {
                fileToUpload = resumeFile;
            }
            const data = await applyToDrive(driveId, fileToUpload);
            setMessage(data.message || "Applied for Drive Successfully!");
            setResumeFile(null);
            setApplying(null);
        } catch (err) {
            setApplying(null);
            if (err.message === "jwt expired") {
                logout();
                setError("Session expired. Please login again.");
                return;
            }
            setError(err.message);
            console.error(err);
        }
    }

    async function handleDelete(driveId) {
        if (!window.confirm("Are you sure you want to delete this drive?")) return;
        setMessage("");
        setError("");
        try {
            const data = await deleteDrive(driveId);
            setDrives(previous =>
                previous.filter(drive => drive._id !== driveId)
            );
            setMessage(data.message);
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

    function handleDriveFormChange(event) {
        setMessage("");
        setError("");
        const field = event.target.name;
        const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
        setDriveForm(previous => ({
            ...previous,
            [field]: value
        }));
    }

    const handleCancelEdit = () => {
        setEditingDrive(null);
        setDriveForm(initialDriveForm);
        setError("");
        setMessage("");
    };

    async function handleSubmitForm(event) {
        event.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);
        try {
            if (editingDrive) {
                const data = await updateDrive(editingDrive._id, driveForm);
                setDrives(previous =>
                    previous.map(drive =>
                        drive._id === data._id ? data : drive
                    )
                );
                setMessage("Drive updated successfully");
                setEditingDrive(null);
                setDriveForm(initialDriveForm);
            } else {
                const data = await createDrive(driveForm);
                setDrives(previous => [data, ...previous]);
                setMessage("Drive Created Successfully");
                setDriveForm(initialDriveForm);
            }
            setLoading(false);
        } catch (err) {
            setLoading(false);
            if (err.message === "jwt expired") {
                logout();
                setError("Session expired. Please login again.");
                return;
            }
            setError(err.message);
            console.error(err);
        }
    }

    const handleEditDrive = (drive) => {
        setEditingDrive(drive);
        setDriveForm({
            company: drive.company._id,
            role: drive.role,
            package: drive.package,
            location: drive.location,
            deadline: drive.deadline.split("T")[0],
            eligibility: drive.eligibility,
            description: drive.description,
            requiresResume: drive.requiresResume || false
        });
    };

    if (loading && drives.length === 0) {
        return <h2 className="page-title">Loading drives...</h2>;
    }

    return (
        <div>
            <h2 className="page-title">Placement Drives</h2>
            {message && <div className="message-success">{message}</div>}
            {error && <div className="message-error">{error}</div>}
            
            {role === 'placement_officer' && (
                <div className="drive-form-container">
                    <h3 style={{ color: '#6a4a4a', marginBottom: '15px' }}>
                        {editingDrive ? 'Edit Drive' : 'Create New Drive'}
                    </h3>
                    <form onSubmit={handleSubmitForm}>
                        <div className="form-group">
                            <label htmlFor="company">Company:</label>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <select
                                    name="company"
                                    id="company"
                                    value={driveForm.company}
                                    onChange={handleDriveFormChange}
                                    required
                                    style={{ flex: 1 }}
                                >
                                    <option value="">Select Company</option>
                                    {companies.map((company) => (
                                        <option key={company._id} value={company._id}>
                                            {company.name}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowCompanyForm(!showCompanyForm)}
                                    style={{ whiteSpace: 'nowrap' }}
                                >
                                    {showCompanyForm ? 'Cancel' : '+ Add Company'}
                                </button>
                            </div>
                            {companies.length === 0 && !showCompanyForm && (
                                <p style={{ color: '#d46a6a', fontSize: '0.9rem', marginTop: '5px' }}>
                                    No companies available. Click "Add Company" to create one.
                                </p>
                            )}
                        </div>

                        {showCompanyForm && (
                            <div style={{ 
                                background: '#f8f0f0', 
                                padding: '20px', 
                                borderRadius: '12px',
                                marginBottom: '20px',
                                border: '1px solid #f0e0e0'
                            }}>
                                <h4 style={{ color: '#6a4a4a', marginBottom: '15px' }}>Add New Company</h4>
                                <div className="form-group">
                                    <label>Company Name:</label>
                                    <input
                                        type="text"
                                        value={newCompany.name}
                                        onChange={(e) => setNewCompany({...newCompany, name: e.target.value})}
                                        placeholder="e.g., Google"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Industry:</label>
                                    <input
                                        type="text"
                                        value={newCompany.industry}
                                        onChange={(e) => setNewCompany({...newCompany, industry: e.target.value})}
                                        placeholder="e.g., Technology"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Location:</label>
                                    <input
                                        type="text"
                                        value={newCompany.location}
                                        onChange={(e) => setNewCompany({...newCompany, location: e.target.value})}
                                        placeholder="e.g., Mumbai, India"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Description:</label>
                                    <textarea
                                        value={newCompany.description}
                                        onChange={(e) => setNewCompany({...newCompany, description: e.target.value})}
                                        placeholder="Company description..."
                                        rows="2"
                                    />
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleCreateCompany}
                                    disabled={loading || !newCompany.name}
                                >
                                    {loading ? "Creating..." : "Create Company"}
                                </button>
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="role">Role:</label>
                            <input
                                name="role"
                                id="role"
                                type="text"
                                value={driveForm.role}
                                onChange={handleDriveFormChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="package">Package:</label>
                            <input
                                name="package"
                                id="package"
                                type="text"
                                value={driveForm.package}
                                onChange={handleDriveFormChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="location">Location:</label>
                            <input
                                name="location"
                                id="location"
                                type="text"
                                value={driveForm.location}
                                onChange={handleDriveFormChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="deadline">Deadline:</label>
                            <input
                                name="deadline"
                                id="deadline"
                                type="date"
                                value={driveForm.deadline}
                                onChange={handleDriveFormChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="eligibility">Eligibility:</label>
                            <input
                                name="eligibility"
                                id="eligibility"
                                type="text"
                                value={driveForm.eligibility}
                                onChange={handleDriveFormChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="description">Description:</label>
                            <textarea
                                name="description"
                                id="description"
                                value={driveForm.description}
                                onChange={handleDriveFormChange}
                                required
                            />
                        </div>
                        <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <label htmlFor="requiresResume" style={{ marginBottom: 0 }}>Requires Resume:</label>
                            <input
                                type="checkbox"
                                id="requiresResume"
                                name="requiresResume"
                                checked={driveForm.requiresResume}
                                onChange={handleDriveFormChange}
                                style={{ width: '20px', height: '20px' }}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? "Saving..." : (editingDrive ? "Update Drive" : "Create Drive")}
                            </button>
                            {editingDrive && (
                                <button type="button" className="btn btn-secondary" onClick={() => handleCancelEdit()}>
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            )}
            
            {drives.length === 0 && !loading && !error && (
                <p style={{ textAlign: 'center', color: '#8a7a7a', padding: '40px 0' }}>
                    No drives available at the moment.
                </p>
            )}
            
            {drives.map((drive) => {
                const isDeadlinePassed = drive?.deadline ? new Date() > new Date(drive.deadline) : false;
                const isOwner = drive?.createdBy && auth?.userId && drive.createdBy._id === auth.userId;
                const companyName = drive?.company?.name || 'Unknown Company';
                const driveRole = drive?.role || 'Unknown Role';
                const drivePackage = drive?.package || 'N/A';
                const driveLocation = drive?.location || 'N/A';
                const driveEligibility = drive?.eligibility || 'N/A';
                const driveDescription = drive?.description || 'No description available';
                const requiresResume = drive?.requiresResume || false;
                const createdByName = drive?.createdBy?.name || 'Unknown Officer';
                const createdByEmail = drive?.createdBy?.email || '';

                return (
                    <div className="drive-card" key={drive._id || Math.random()}>
                        <h3>{driveRole}</h3>
                        <p><strong>Company:</strong> {companyName}</p>
                        <p><strong>Package:</strong> {drivePackage}</p>
                        <p><strong>Location:</strong> {driveLocation}</p>
                        <p><strong>Deadline:</strong> {drive?.deadline ? new Date(drive.deadline).toLocaleDateString() : 'N/A'}</p>
                        {isDeadlinePassed && (
                            <p style={{ color: '#d46a6a', fontWeight: 'bold' }}>⚠️ Deadline Passed</p>
                        )}
                        {requiresResume && (
                            <p><strong>Resume Required:</strong> Yes</p>
                        )}
                        {drive?.createdBy && (
                            <p><strong>Created By:</strong> {createdByName} {createdByEmail && `(${createdByEmail})`}</p>
                        )}
                        <p><strong>Eligibility:</strong> {driveEligibility}</p>
                        <p><strong>Description:</strong> {driveDescription}</p>
                        <div className="actions">
                            {role === "student" && (
                                <>
                                    {requiresResume && (
                                        <div className="form-group" style={{ marginBottom: '10px' }}>
                                            <label>Upload Resume (PDF/DOC/DOCX):</label>
                                            <input
                                                type="file"
                                                accept=".pdf,.doc,.docx"
                                                onChange={(e) => {
                                                    const file = e.target.files[0];
                                                    if (file && file.size > 5 * 1024 * 1024) {
                                                        setError("File size must be less than 5MB");
                                                        return;
                                                    }
                                                    setResumeFile(file);
                                                }}
                                                style={{ padding: '8px', border: '2px solid #f0e0e0', borderRadius: '8px', width: '100%' }}
                                            />
                                            {resumeFile && (
                                                <p style={{ color: '#4a7a4a', fontSize: '0.9rem', marginTop: '5px' }}>
                                                    ✓ {resumeFile.name} ({Math.round(resumeFile.size / 1024)} KB)
                                                </p>
                                            )}
                                        </div>
                                    )}
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => handleApply(drive._id)}
                                        disabled={applying === drive._id || isDeadlinePassed || (requiresResume && !resumeFile)}
                                    >
                                        {applying === drive._id ? "Applying..." :
                                            isDeadlinePassed ? "Deadline Passed" :
                                            (requiresResume && !resumeFile) ? "Upload Resume" : "Apply"}
                                    </button>
                                    {isDeadlinePassed && (
                                        <p style={{ color: '#d46a6a', fontSize: '0.9rem', marginTop: '5px' }}>
                                            Cannot apply - deadline has passed
                                        </p>
                                    )}
                                    {requiresResume && !resumeFile && !isDeadlinePassed && (
                                        <p style={{ color: '#8a7a7a', fontSize: '0.9rem', marginTop: '5px' }}>
                                            Please upload your resume to apply
                                        </p>
                                    )}
                                </>
                            )}
                            {role === "placement_officer" && isOwner && (
                                <>
                                    <button className="btn btn-danger" onClick={() => handleDelete(drive._id)}>Delete</button>
                                    <button className="btn btn-secondary" onClick={() => handleEditDrive(drive)}>Edit</button>
                                </>
                            )}
                            {role === "placement_officer" && !isOwner && drive?.createdBy && (
                                <p style={{ color: '#8a7a7a', fontSize: '0.9rem', fontStyle: 'italic' }}>
                                    You cannot edit or delete this drive (created by {createdByName})
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Drives;