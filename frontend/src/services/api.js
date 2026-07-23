import axios from "axios";

const API_URL = "http://localhost:5000";

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("role");
        }
        return Promise.reject(error);
    }
);

export const registerUser = async (userData) => {
    try {
        const response = await api.post("/auth/register", userData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Registration failed" };
    }
};

export const loginUser = async (credentials) => {
    try {
        const response = await api.post("/auth/login", credentials);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Login failed" };
    }
};

export const getDrives = async () => {
    try {
        const response = await api.get("/drive");
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to fetch drives" };
    }
};

export const getCompanies = async () => {
    try {
        const response = await api.get("/company");
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to fetch companies" };
    }
};

export const createDrive = async (driveData) => {
    try {
        const response = await api.post("/drive", driveData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to create drive" };
    }
};

export const updateDrive = async (driveId, driveData) => {
    try {
        const response = await api.put(`/drive/${driveId}`, driveData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to update drive" };
    }
};

export const deleteDrive = async (driveId) => {
    try {
        const response = await api.delete(`/drive/${driveId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to delete drive" };
    }
};

export const applyToDrive = async (driveId, resumeFile) => {
    try {
        const formData = new FormData();
        formData.append('driveId', driveId);
        if (resumeFile) {
            formData.append('resume', resumeFile);
        }
        const response = await api.post("/applications", formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to apply for drive" };
    }
};

export const getApplications = async () => {
    try {
        const response = await api.get("/applications");
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to fetch applications" };
    }
};

export const updateApplicationStatus = async (applicationId, status) => {
    try {
        const response = await api.put(`/applications/${applicationId}/status`, { status });
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to update status" };
    }
};

export const deleteApplication = async (applicationId) => {
    try {
        const response = await api.delete(`/applications/${applicationId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to delete application" };
    }
};

export const getStudentDashboard = async () => {
    try {
        const response = await api.get("/dashboard/student");
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to fetch dashboard" };
    }
};

export const getOfficerDashboard = async () => {
    try {
        const response = await api.get("/dashboard/officer");
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Failed to fetch dashboard" };
    }
};

export default api;