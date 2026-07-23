function RoleFeatures({ role }) {
    const studentFeatures = [
        "View placement drives",
        "Apply for eligible drives",
        "Track my applications",
        "View application status"
    ];
    const officerFeatures = [
        "Manage companies",
        "Create placement drives",
        "View student applications",
        "Update application status"
    ];
    let list;
    if (role === 'student') {
        list = <div className="role-features">
            <h3 style={{ color: '#6a4a4a', marginBottom: '15px' }}>Student Features</h3>
            <ul>
                {studentFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                ))}
            </ul>
        </div>;
    } else if (role === "placement_officer") {
        list = <div className="role-features">
            <h3 style={{ color: '#6a4a4a', marginBottom: '15px' }}>Placement Officer Features</h3>
            <ul>
                {officerFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                ))}
            </ul>
        </div>;
    } else list = <h3 style={{ color: '#8a7a7a', textAlign: 'center' }}>Please login to see the features</h3>;
    return list;
}

export default RoleFeatures;