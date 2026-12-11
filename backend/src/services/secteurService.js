const secteurRepository = require("../repositories/secteurRepository");

async function getSecteursActifs() {
    return secteurRepository.findAllActifs();
}

module.exports = { getSecteursActifs };