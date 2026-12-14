const Secteur = require("../models/Secteur");

async function findAllActifs() {
    return await Secteur.find({ actif: true });
}
async function findActifById(id) {
    return await Secteur.findOne({_id: id,actif: true});
}

module.exports = { findAllActifs ,
    findActifById
};