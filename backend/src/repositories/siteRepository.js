const Site = require("../models/Site");

async function findByClientId(clientId) {
    return await Site.find({ clientId })
        .populate("secteurId", "code libelle actif");
}

async function findByIdAndClientId(id, clientId) {
    return await Site.findOne({_id: id,clientId});
}

async function create(data) {
    return await Site.create(data);
}

async function update(id, clientId, data) {
    return await Site.findOneAndUpdate(
        { _id: id, clientId },
        { $set: data },
        {new: true,runValidators: true}
    ).populate("secteurId", "code libelle actif");
}

module.exports = {
    findByClientId,
    findByIdAndClientId,
    create,
    update
};