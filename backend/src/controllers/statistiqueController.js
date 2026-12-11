const statistiqueService = require("../services/statistiqueService");

async function getStatistiquesSecteurs(req, res, next) {

    try {

        const statistiques =
            await statistiqueService.getStatistiquesSecteurs(
                req.user.id,
                req.query
            );

        return res.status(200).json(statistiques);

    } catch (error) {
        next(error);
    }
}

module.exports = {
    getStatistiquesSecteurs
};