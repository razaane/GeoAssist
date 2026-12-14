const secteurRepository = require("../repositories/secteurRepository");

async function getSecteursActifs() {
    const secteurs = await secteurRepository.findAllActifs({actif: true });
    return secteurs;
}

module.exports = { getSecteursActifs };