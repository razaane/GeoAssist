const statistiqueRepository = require("../repositories/statistiqueRepository");
const AppError = require("../utils/AppError");

async function getStatistiquesSecteurs(clientId, query) {

    const { dateDebut, dateFin } = query;

    const debut = dateDebut ? new Date(dateDebut) : null;
    const fin = dateFin ? new Date(dateFin) : null;

    if (fin) {
        fin.setUTCHours(23, 59, 59, 999);
    }

    if ((debut && isNaN(debut.getTime())) ||
        (fin && isNaN(fin.getTime()))) {
        throw new AppError("Date invalide", 400);
    }

    if (debut && fin && debut > fin) {
        throw new AppError("Période invalide", 400);
    }

    return await statistiqueRepository.getStatistiquesSecteurs(
        clientId, debut, fin
    );
}

module.exports = { getStatistiquesSecteurs };