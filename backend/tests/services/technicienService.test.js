const technicienService = require("../../src/services/technicienService");
const userRepository = require("../../src/repositories/userRepository");
const interventionRepository = require("../../src/repositories/interventionRepository");

jest.mock("../../src/repositories/userRepository");
jest.mock("../../src/repositories/interventionRepository");

const technicienId = "507f1f77bcf86cd799439012";

describe("TechnicienService", () => {

    beforeEach(() => {
        jest.resetAllMocks();
    });

    // POSITION GEOGRAPHIQUE

    test("doit enregistrer une position valide avec horodatage", async () => {

        // Arrange
        const localisation = {
            type: "Point",
            coordinates: [-8.0025, 31.6348]
        };

        userRepository.updateById.mockImplementation(
            async (id, data) => ({
                _id: id,
                ...data
            })
        );

        // Act
        const result = await technicienService.updatePosition(
            technicienId,
            localisation
        );

        // Assert
        expect(result.location).toEqual(localisation);
        expect(result.positionMajLe).toBeInstanceOf(Date);

        expect(userRepository.updateById)
            .toHaveBeenCalledWith(
                technicienId,
                {
                    location: localisation,
                    positionMajLe: expect.any(Date)
                }
            );
    });

    test("doit refuser une longitude invalide", async () => {

        // Arrange
        const localisation = {
            type: "Point",
            coordinates: [200, 31.6348]
        };

        // Act & Assert
        await expect(
            technicienService.updatePosition(
                technicienId,
                localisation
            )
        ).rejects.toMatchObject({
            message: "Position géographique invalide",
            statusCode: 400
        });

        expect(userRepository.updateById)
            .not.toHaveBeenCalled();
    });

    test("doit refuser une latitude invalide", async () => {

        // Arrange
        const localisation = {
            type: "Point",
            coordinates: [-8.0025, 100]
        };

        // Act & Assert
        await expect(
            technicienService.updatePosition(
                technicienId,
                localisation
            )
        ).rejects.toMatchObject({
            message: "Position géographique invalide",
            statusCode: 400
        });
    });

    test("doit refuser une position GeoJSON invalide", async () => {

        // Arrange
        const localisation = {
            type: "LineString",
            coordinates: [-8.0025, 31.6348]
        };

        // Act & Assert
        await expect(
            technicienService.updatePosition(
                technicienId,
                localisation
            )
        ).rejects.toMatchObject({
            message: "Position géographique invalide",
            statusCode: 400
        });
    });

    // DISPONIBILITE

    test("doit permettre au technicien de devenir disponible", async () => {

        // Arrange
        userRepository.updateById.mockResolvedValue({
            _id: technicienId,
            disponible: true
        });

        // Act
        const result =
            await technicienService.updateDisponibilite(
                technicienId,
                true
            );

        // Assert
        expect(result.disponible).toBe(true);

        expect(userRepository.updateById)
            .toHaveBeenCalledWith(
                technicienId,
                { disponible: true }
            );
    });

    test("doit refuser une disponibilité non booléenne", async () => {

        // Act & Assert
        await expect(
            technicienService.updateDisponibilite(
                technicienId,
                "true"
            )
        ).rejects.toMatchObject({
            message: "Disponibilité invalide",
            statusCode: 400
        });

        expect(userRepository.updateById)
            .not.toHaveBeenCalled();
    });

    test("doit refuser le passage vers indisponible avec une mission active", async () => {

        // Arrange
        interventionRepository.existsMissionActive
            .mockResolvedValue({
                _id: "507f1f77bcf86cd799439011"
            });

        // Act & Assert
        await expect(
            technicienService.updateDisponibilite(
                technicienId,
                false
            )
        ).rejects.toMatchObject({
            message: "Vous ne pouvez pas devenir indisponible pendant une mission active",
            statusCode: 409
        });

        expect(interventionRepository.existsMissionActive)
            .toHaveBeenCalledWith(technicienId);

        expect(userRepository.updateById)
            .not.toHaveBeenCalled();
    });

    test("doit permettre le passage vers indisponible sans mission active", async () => {

        // Arrange
        interventionRepository.existsMissionActive
            .mockResolvedValue(null);

        userRepository.updateById.mockResolvedValue({
            _id: technicienId,
            disponible: false
        });

        // Act
        const result =
            await technicienService.updateDisponibilite(
                technicienId,
                false
            );

        // Assert
        expect(result.disponible).toBe(false);

        expect(userRepository.updateById)
            .toHaveBeenCalledWith(
                technicienId,
                { disponible: false }
            );
    });

});