const statistiqueRepository = require("../repositories/statistiqueRepository");
const AppError = require("../utils/AppError");

async function getStatistiquesSecteurs(clientId, query) {

    const { dateDebut, dateFin } = query;

    function parseDate(value, finJournee = false) {

        if (value === undefined) return null;

        if (
            typeof value !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(value)
        ) {
            throw new AppError("Date invalide", 400);
        }

        const date = new Date(`${value}T00:00:00.000Z`);

        if (
            Number.isNaN(date.getTime()) ||
            date.toISOString().slice(0, 10) !== value
        ) {
            throw new AppError("Date invalide", 400);
        }

        if (finJournee) {
            date.setUTCHours(23, 59, 59, 999);
        }

        return date;
    }

    const debut = parseDate(dateDebut);
    const fin = parseDate(dateFin, true);

    if (debut && fin && debut > fin) {
        throw new AppError("Période invalide", 400);
    }

    return statistiqueRepository.getStatistiquesSecteurs(
        clientId,
        debut,
        fin
    );
}

module.exports = {
    getStatistiquesSecteurs
};