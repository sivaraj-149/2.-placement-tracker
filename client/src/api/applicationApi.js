import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

export const getApplications = () => {
    return API.get("/applications");
};

export const addApplication = (applicationData) => {
    return API.post("/applications", applicationData);
};

export const deleteApplication = (id) => {
    return API.delete(`/applications/${id}`);
};

export const updateApplication = (id, applicationData) => {
    return API.put(`/applications/${id}`, applicationData);
};

