const Intervention = require("../models/Intervention");

async function getStatistiquesSecteurs(clientId, debut, fin) {

    const filtre = { clientId };

    if (debut || fin) {
        filtre.createdAt = {};

        if (debut) {
            filtre.createdAt.$gte = debut;
        }

        if (fin) {
            filtre.createdAt.$lte = fin;
        }
    }

    const interventions = await Intervention.find(filtre)
        .populate("secteurId");

    const statistiques = {};

    interventions.forEach((intervention) => {

        const secteur = intervention.secteurId;

        if (!secteur) return;

        const id = secteur._id.toString();

        if (!statistiques[id]) {
            statistiques[id] = {
                secteurId: id,
                code: secteur.code,
                secteur: secteur.libelle,
                actif: secteur.actif,
                total: 0,
                terminees: 0,
                totalMinutes: 0,
                nombreDelais: 0
            };
        }

        const stat = statistiques[id];

        stat.total++;

        if (intervention.statut === "terminee") {

            stat.terminees++;

            if (intervention.dateCloture) {

                const minutes =
                    (intervention.dateCloture -
                     intervention.createdAt) / 60000;

                stat.totalMinutes += minutes;
                stat.nombreDelais++;
            }
        }
    });

    return Object.values(statistiques).map((stat) => ({
        secteurId: stat.secteurId,
        code: stat.code,
        secteur: stat.secteur,
        actif: stat.actif,
        total: stat.total,
        terminees: stat.terminees,
        delaiMoyenMinutes: stat.nombreDelais > 0
            ? Number((stat.totalMinutes / stat.nombreDelais).toFixed(2))
            : null
    })).sort((a, b) => a.secteur.localeCompare(b.secteur));
}

module.exports = { getStatistiquesSecteurs };