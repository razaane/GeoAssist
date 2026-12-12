const secteurService = require("../services/secteurService");

async function getSecteursActifs(req, res, next) {
    try {
        const secteurs = await secteurService.getSecteursActifs();

        return res.status(200).json(secteurs);

    } catch (error) {
        next(error);
    }
}

module.exports = { getSecteursActifs };