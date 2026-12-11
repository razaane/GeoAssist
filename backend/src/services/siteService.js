const siteRepository = require("../repositories/siteRepository");
const secteurRepository = require("../repositories/secteurRepository");
const interventionRepository = require("../repositories/interventionRepository");
const AppError = require("../utils/AppError");

async function getSitesByClient(clientId) {

    const sites = await siteRepository.findByClientId(clientId);

    return Promise.all(
        sites.map(async site => ({
            ...site.toObject(),

            hasIntervention: Boolean(
                await interventionRepository.existsBySiteId(site._id)
            )
        }))
    );
}
async function createSite(clientId, data) {
    const secteur = await secteurRepository.findActifById(
        data.secteurId
    );

    if (!secteur) {
        throw new AppError("Secteur inexistant ou inactif", 400);
    }

    return siteRepository.create({
        nom: data.nom,
        adresse: data.adresse,
        secteurId: data.secteurId,
        localisation: data.localisation,
        clientId
    });
}

async function updateSite(id, clientId, data) {
    const site = await siteRepository.findByIdAndClientId(
        id,
        clientId
    );

    if (!site) {
        throw new AppError("Site introuvable", 404);
    }

    // GEO-88 : Détecter les modifications protégées

    const secteurChanged =
        data.secteurId !== undefined &&
        String(data.secteurId) !== String(site.secteurId);

    const localisationChanged =
        data.localisation !== undefined &&
        (
            data.localisation.type !== site.localisation.type ||
            JSON.stringify(data.localisation.coordinates) !==
            JSON.stringify(site.localisation.coordinates)
        );

    if (secteurChanged || localisationChanged) {
        const hasIntervention =
            await interventionRepository.existsBySiteId(id);

        if (hasIntervention) {
            throw new AppError(
                "Impossible de modifier le secteur ou la localisation",
                409
            );
        }
    }

    // Préparer les modifications autorisées

    const changes = {};

    if (data.nom !== undefined) {
        changes.nom = data.nom;
    }

    if (data.adresse !== undefined) {
        changes.adresse = data.adresse;
    }

    if (secteurChanged) {
        const secteur = await secteurRepository.findActifById(
            data.secteurId
        );

        if (!secteur) {
            throw new AppError("Secteur inexistant ou inactif", 400);
        }

        changes.secteurId = data.secteurId;
    }

    if (localisationChanged) {
        changes.localisation = data.localisation;
    }

    return siteRepository.update(id, clientId, changes);
}

module.exports = {
    getSitesByClient,
    createSite,
    updateSite
};