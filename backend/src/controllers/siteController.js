const siteService = require("../services/siteService");

async function getSites(req, res, next) {
    try {
        const clientId = req.user.id;
        const sites = await siteService.getSitesByClient(clientId);

        return res.status(200).json(sites);

    } catch (error) {
        next(error);
    }
}

module.exports = { getSites };