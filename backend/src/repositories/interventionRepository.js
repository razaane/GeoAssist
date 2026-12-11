const Intervention = require("../models/Intervention");

async function existsBySiteId(siteId) {
    return Intervention.exists({ siteId });
}

async function create(data) {
    return Intervention.create(data);
}

async function findAll(filters) {
    return Intervention.find(filters)
        .populate("siteId", "nom adresse")
        .populate("secteurId", "code libelle")
        .populate("technicienId", "name")
        .sort({ createdAt: -1 });
}

async function findOne(filters) {
    return Intervention.findOne(filters)
        .populate("siteId", "nom adresse")
        .populate("secteurId", "code libelle")
        .populate("technicienId", "name")
        .populate("historique.auteurId", "name")
        .populate("notes.auteurId", "name");
}

module.exports = {
    existsBySiteId,
    create,
    findAll,
    findOne
};