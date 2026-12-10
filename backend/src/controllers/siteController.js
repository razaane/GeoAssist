const siteService = require("../services/siteService");

async function getSites(req, res, next) {
    try {
        const sites = await siteService.getSitesByClient(
            req.user.id
        );

        return res.status(200).json(sites);
    } catch (error) {
        next(error);
    }
}

async function createSite(req, res, next) {
    try {
        const site = await siteService.createSite(
            req.user.id,
            req.body
        );

        return res.status(201).json(site);
    } catch (error) {
        next(error);
    }
}

async function updateSite(req, res, next) {
    try {
        const site = await siteService.updateSite(
            req.params.id,
            req.user.id,
            req.body
        );

        return res.status(200).json(site);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getSites,
    createSite,
    updateSite
};