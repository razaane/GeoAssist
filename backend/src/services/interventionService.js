const interventionRepository = require("../repositories/interventionRepository");
const siteRepository = require("../repositories/siteRepository");
const secteurRepository = require("../repositories/secteurRepository");
const AppError = require("../utils/AppError");
const mongoose = require("mongoose");
const userRepository = require("../repositories/userRepository");

async function createIntervention(clientId, data) {

    const { titre, description, siteId } = data;

    if (!titre?.trim() || !description?.trim() ||
        !mongoose.isValidObjectId(siteId)) {
        throw new AppError("Données invalides", 400);
    }

    const site = await siteRepository.findByIdAndClientId(
        siteId,
        clientId
    );

    if (!site) {
        throw new AppError("Site introuvable", 404);
    }

    const secteur = await secteurRepository.findActifById(
        site.secteurId
    );

    if (!secteur) {
        throw new AppError("Secteur inactif", 400);
    }

    return interventionRepository.create({
        titre,
        description,
        clientId,
        siteId: site._id,
        secteurId: site.secteurId,

        localisation: {
            type: site.localisation.type,
            coordinates: [...site.localisation.coordinates]
        },

        statut: "a_prendre_en_charge",
        technicienId: null,

        historique: [
            {
                statut: "a_prendre_en_charge",
                auteurId: clientId,
                date: new Date()
            }
        ]
    });
}

async function getInterventions(user, query) {

    const filters = {};

    if (user.role === "client") {
        filters.clientId = user.id;
    } else {
        filters.technicienId = user.id;
    }

    if (query.statut) {
        const statuts = [
            "a_prendre_en_charge",
            "affectee",
            "en_cours",
            "terminee"
        ];

        if (!statuts.includes(query.statut)) {
            throw new AppError("Statut invalide", 400);
        }

        filters.statut = query.statut;
    }

    if (query.secteurId) {
        if (!mongoose.isValidObjectId(query.secteurId)) {
            throw new AppError("Secteur invalide", 400);
        }

        filters.secteurId = query.secteurId;
    }

    return interventionRepository.findAll(filters);
}

async function getInterventionById(id, user) {

    if (!mongoose.isValidObjectId(id)) {
        throw new AppError("Identifiant invalide", 400);
    }

    const filters = { _id: id };

    if (user.role === "client") {
        filters.clientId = user.id;
    } else {
        filters.technicienId = user.id;
    }

    const intervention =
        await interventionRepository.findOne(filters);

    if (!intervention) {
        throw new AppError("Intervention introuvable", 404);
    }

    return intervention;
}

async function getInterventionsProches(technicienId, rayon) {

    const distance = Number(rayon);

    if (
        !Number.isFinite(distance) ||
        distance < 0.1 ||
        distance > 50
    ) {
        throw new AppError(
            "Le rayon doit être compris entre 0.1 et 50 km",
            400
        );
    }

    const technicien = await userRepository.findById(technicienId);

    if (!technicien) {
        throw new AppError("Technicien introuvable", 404);
    }

    if (!technicien.disponible) {
        throw new AppError("Vous êtes indisponible", 409);
    }

    if (
        technicien.location?.type !== "Point" ||
        technicien.location?.coordinates?.length !== 2 ||
        !technicien.positionMajLe
    ) {
        throw new AppError(
            "Veuillez enregistrer votre position",
            409
        );
    }

    const missionActive =
        await interventionRepository.existsMissionActive(technicienId);

    if (missionActive) {
        throw new AppError(
            "Vous avez déjà une mission active",
            409
        );
    }

    return interventionRepository.findProches(
        technicien.location,
        distance
    );
}
async function updateStatut(id, technicienId, statut) {

    if (!mongoose.isValidObjectId(id)) {
        throw new AppError("Identifiant invalide", 400);
    }

    const transitions = {
        en_cours: "affectee",
        terminee: "en_cours"
    };

    const ancienStatut = transitions[statut];

    if (!ancienStatut) {
        throw new AppError("Statut invalide", 400);
    }

    const intervention = await interventionRepository.findOne({
        _id: id,
        technicienId
    });

    if (!intervention) {
        throw new AppError("Intervention introuvable", 404);
    }

    const updated = await interventionRepository.updateStatut(
        id,
        technicienId,
        ancienStatut,
        statut
    );

    if (!updated) {
        throw new AppError("Transition de statut interdite", 409);
    }

    return updated;
}

async function addNote(id, user, texte) {

    if (!mongoose.isValidObjectId(id)) {
        throw new AppError("Identifiant invalide", 400);
    }

    if (
        typeof texte !== "string" ||
        !texte.trim() ||
        texte.trim().length > 1000
    ) {
        throw new AppError(
            "La note doit contenir entre 1 et 1000 caractères",
            400
        );
    }

    const intervention = await getInterventionById(id, user);

    if (intervention.statut === "terminee") {
        throw new AppError(
            "Cette intervention est déjà terminée",
            409
        );
    }

    const updated = await interventionRepository.addNote(
        id,
        user,
        texte.trim()
    );

    if (!updated) {
        throw new AppError("Impossible d'ajouter une note", 409);
    }

    return updated;
}

async function prendreEnCharge(id, technicienId, rayon) {

    if (!mongoose.isValidObjectId(id)) {
        throw new AppError("Identifiant invalide", 400);
    }

    const distance = Number(rayon);

    if (
        !Number.isFinite(distance) ||
        distance < 0.1 ||
        distance > 50
    ) {
        throw new AppError(
            "Le rayon doit être compris entre 0.1 et 50 km",
            400
        );
    }

    const technicien = await userRepository.findById(technicienId);

    if (!technicien) {
        throw new AppError("Technicien introuvable", 404);
    }

    if (!technicien.disponible) {
        throw new AppError("Vous êtes indisponible", 409);
    }

    if (
        technicien.location?.type !== "Point" ||
        technicien.location?.coordinates?.length !== 2 ||
        !technicien.positionMajLe
    ) {
        throw new AppError(
            "Veuillez enregistrer votre position",
            409
        );
    }

    const missionActive =
        await interventionRepository.existsMissionActive(technicienId);

    if (missionActive) {
        throw new AppError(
            "Vous avez déjà une mission active",
            409
        );
    }

    try {

        const intervention =
            await interventionRepository.prendreEnCharge(
                id,
                technicienId,
                technicien.location,
                distance
            );

        if (!intervention) {
            throw new AppError(
                "Intervention indisponible ou hors du rayon",
                409
            );
        }

        return intervention;

    } catch (error) {

        if (error.code === 11000) {
            throw new AppError(
                "Vous avez déjà une mission active",
                409
            );
        }

        throw error;
    }
}
module.exports = {
    createIntervention,
    getInterventions,
    getInterventionById,
    getInterventionsProches,
    updateStatut,
    addNote,
    prendreEnCharge
};