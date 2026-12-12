const interventionService = require("../services/interventionService");

async function createIntervention(req, res, next) {
    try {
        const intervention =
            await interventionService.createIntervention(
                req.user.id,
                req.body
            );

        res.status(201).json(intervention);

    } catch (error) {
        next(error);
    }
}

async function getInterventions(req, res, next) {
    try {
        const interventions =
            await interventionService.getInterventions(
                req.user,
                req.query
            );

        res.status(200).json(interventions);

    } catch (error) {
        next(error);
    }
}

async function getInterventionById(req, res, next) {
    try {
        const intervention =
            await interventionService.getInterventionById(
                req.params.id,
                req.user
            );

        res.status(200).json(intervention);

    } catch (error) {
        next(error);
    }
}

async function getInterventionsProches(req, res, next) {
    try {
        const interventions =
            await interventionService.getInterventionsProches(
                req.user.id,
                req.query.rayon
            );

        return res.status(200).json(interventions);

    } catch (error) {
        next(error);
    }
}
async function updateStatut(req, res, next) {
    try {
        const intervention = await interventionService.updateStatut(
            req.params.id,
            req.user.id,
            req.body.statut
        );

        return res.status(200).json(intervention);

    } catch (error) {
        next(error);
    }
}

async function addNote(req, res, next) {
    try {

        const intervention = await interventionService.addNote(
            req.params.id,
            req.user,
            req.body.texte
        );

        return res.status(200).json(intervention);

    } catch (error) {
        next(error);
    }
}
async function prendreEnCharge(req, res, next) {
    try {

        const intervention =
            await interventionService.prendreEnCharge(
                req.params.id,
                req.user.id,
                req.body.rayon
            );

        return res.status(200).json(intervention);

    } catch (error) {
        next(error);
    }
}
module.exports = {
    createIntervention,
    getInterventions,
    getInterventionById,
    getInterventionsProches,
    updateStatut,
    addNote,
    prendreEnCharge
};