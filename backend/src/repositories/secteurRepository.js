const Secteur = require("../models/Secteur");

async function findAllActifs() {
    return Secteur.find({ actif: true });
}

module.exports = { findAllActifs };