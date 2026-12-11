import api from "./axios";

export async function createIntervention(data) {
    const response = await api.post("/interventions", data);
    return response.data;
}

export async function getInterventions(filters = {}) {
    const response = await api.get("/interventions", {
        params: filters
    });

    return response.data;
}

export async function getInterventionById(id) {
    const response = await api.get(`/interventions/${id}`);
    return response.data;
}