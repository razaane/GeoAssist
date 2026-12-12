const userRepository = require("../repositories/userRepository");
const AppError = require("../utils/AppError");
const interventionRepository = require("../repositories/interventionRepository");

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

    if (disponible === false) {

        const missionActive =
            await interventionRepository.existsMissionActive(id);

        if (missionActive) {
            throw new AppError(
                "Vous ne pouvez pas devenir indisponible pendant une mission active",
                409
            );
        }
    }

    return userRepository.updateById(id, { disponible });
}

module.exports = {
    updatePosition,
    updateDisponibilite
};