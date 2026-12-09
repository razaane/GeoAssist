const Site = require("../models/Site");

async function findByClientId(clientId) {
    return Site.find({ clientId })
        .populate("secteurId", "code libelle actif");
}

module.exports = { findByClientId };