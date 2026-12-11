const Secteur = require("../models/Secteur");

async function findAllActifs() {
    return Secteur.find({ actif: true });
}
async function findActifById(id) {
    return Secteur.findOne({
        _id: id,
        actif: true
    });
}

module.exports = { findAllActifs ,
    findActifById
};