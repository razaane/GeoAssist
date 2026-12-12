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

export async function getInterventionsProches(rayon) {
    const response = await api.get("/interventions/proches", {
        params: {
            rayon: Number(rayon)
        }
    });

    return response.data;
}
export async function updateStatut(id, statut) {
    const response = await api.patch(
        `/interventions/${id}/statut`,
        { statut }
    );

    return response.data;
}

export async function addNote(id, texte) {
    const response = await api.post(
        `/interventions/${id}/notes`,
        { texte }
    );

    return response.data;
}


export async function prendreEnCharge(id, rayon) {

    const response = await api.patch(
        `/interventions/${id}/prise-en-charge`,
        { rayon: Number(rayon) }
    );

    return response.data;
}