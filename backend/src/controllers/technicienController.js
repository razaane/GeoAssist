const technicienService = require("../services/technicienService");

async function updatePosition(req, res, next) {
    try {
        const technicien = await technicienService.updatePosition(
            req.user.id,
            req.body.localisation
        );

        res.status(200).json(technicien);

    } catch (error) {
        next(error);
    }
}

async function updateDisponibilite(req, res, next) {
    try {
        const technicien = await technicienService.updateDisponibilite(
            req.user.id,
            req.body.disponible
        );

        res.status(200).json(technicien);

    } catch (error) {
        next(error);
    }
}

module.exports = {
    updatePosition,
    updateDisponibilite
};