import api from "./axios";

export async function getSites() {
    const response = await api.get("/sites");
    return response.data;
}

export async function getSecteurs() {
    const response = await api.get("/secteurs");
    return response.data;
}

export async function createSite(data) {
    const response = await api.post("/sites", data);
    return response.data;
}

export async function updateSite(id, data) {
    const response = await api.patch(`/sites/${id}`, data);
    return response.data;
}