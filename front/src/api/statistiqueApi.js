import api from "./axios";

export async function getStatistiquesSecteurs(filtres = {}) {

    const response = await api.get(
        "/statistiques/secteurs",
        { params: filtres }
    );

    return response.data;
}