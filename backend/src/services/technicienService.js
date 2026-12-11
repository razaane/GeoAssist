const userRepository = require("../repositories/userRepository");
const AppError = require("../utils/AppError");

async function updatePosition(id, localisation) {

    const coordinates = localisation?.coordinates;

    if (
        localisation?.type !== "Point" ||
        !Array.isArray(coordinates) ||
        coordinates.length !== 2 ||
        !coordinates.every(Number.isFinite) ||
        Math.abs(coordinates[0]) > 180 ||
        Math.abs(coordinates[1]) > 90
    ) {
        throw new AppError("Position géographique invalide", 400);
    }

    return userRepository.updateById(id, {
        location: localisation,
        positionMajLe: new Date()
    });
}

async function updateDisponibilite(id, disponible) {

    if (typeof disponible !== "boolean") {
        throw new AppError("Disponibilité invalide", 400);
    }

    return userRepository.updateById(id, {
        disponible
    });
}

module.exports = {
    updatePosition,
    updateDisponibilite
};