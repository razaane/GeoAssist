import api from "./axios";

export async function updatePosition(coordinates) {
    const response = await api.patch("/techniciens/me/position", {
        localisation: {
            type: "Point",
            coordinates
        }
    });

    return response.data;
}

export async function updateDisponibilite(disponible) {
    const response = await api.patch(
        "/techniciens/me/disponibilite",
        { disponible }
    );

    return response.data;
}

export async function getTechnicienProfile() {
    const response = await api.get("/auth/me");
    return response.data;
}