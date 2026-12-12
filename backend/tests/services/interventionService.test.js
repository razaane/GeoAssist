const interventionService = require("../../src/services/interventionService");
const interventionRepository = require("../../src/repositories/interventionRepository");
const userRepository = require("../../src/repositories/userRepository");
const siteRepository = require("../../src/repositories/siteRepository");
const secteurRepository = require("../../src/repositories/secteurRepository");

jest.mock("../../src/repositories/interventionRepository");
jest.mock("../../src/repositories/userRepository");
jest.mock("../../src/repositories/siteRepository");
jest.mock("../../src/repositories/secteurRepository");

const interventionId = "507f1f77bcf86cd799439011";
const technicienId = "507f1f77bcf86cd799439012";
const clientId = "507f1f77bcf86cd799439013";
const siteId = "507f1f77bcf86cd799439014";
const secteurId = "507f1f77bcf86cd799439015";

const location = {
    type: "Point",
    coordinates: [-8.0025, 31.6348]
};

const technicien = {
    _id: technicienId,
    role: "technicien",
    disponible: true,
    location,
    positionMajLe: new Date()
};

describe("InterventionService", () => {

    beforeEach(() => {
        jest.resetAllMocks();
    });

    // CREATION

    test("doit créer une intervention avec son historique initial", async () => {

        // Arrange
        const data = {
            titre: "Panne réseau",
            description: "Connexion inaccessible",
            siteId
        };

        siteRepository.findByIdAndClientId.mockResolvedValue({
            _id: siteId,
            secteurId,
            localisation: location
        });

        secteurRepository.findActifById.mockResolvedValue({
            _id: secteurId,
            actif: true
        });

        interventionRepository.create.mockImplementation(
            async data => data
        );

        // Act
        const result = await interventionService.createIntervention(
            clientId,
            data
        );

        // Assert
        expect(result).toMatchObject({
            titre: "Panne réseau",
            clientId,
            siteId,
            secteurId,
            localisation: location,
            statut: "a_prendre_en_charge",
            technicienId: null,
            historique: [
                {
                    statut: "a_prendre_en_charge",
                    auteurId: clientId,
                    date: expect.any(Date)
                }
            ]
        });

        expect(siteRepository.findByIdAndClientId)
            .toHaveBeenCalledWith(siteId, clientId);
    });

    // PRISE EN CHARGE

    test("doit permettre une prise en charge valide", async () => {

        // Arrange
        userRepository.findById.mockResolvedValue(technicien);

        interventionRepository.existsMissionActive
            .mockResolvedValue(null);

        const intervention = {
            _id: interventionId,
            technicienId,
            statut: "affectee",
            historique: [
                {
                    statut: "affectee",
                    auteurId: technicienId,
                    date: new Date()
                }
            ]
        };

        interventionRepository.prendreEnCharge
            .mockResolvedValue(intervention);

        // Act
        const result = await interventionService.prendreEnCharge(
            interventionId,
            technicienId,
            5
        );

        // Assert
        expect(result).toEqual(intervention);

        expect(interventionRepository.prendreEnCharge)
            .toHaveBeenCalledWith(
                interventionId,
                technicienId,
                location,
                5
            );
    });

    test("doit refuser un technicien indisponible", async () => {

        // Arrange
        userRepository.findById.mockResolvedValue({
            ...technicien,
            disponible: false
        });

        // Act & Assert
        await expect(
            interventionService.prendreEnCharge(
                interventionId,
                technicienId,
                5
            )
        ).rejects.toMatchObject({
            message: "Vous êtes indisponible",
            statusCode: 409
        });

        expect(interventionRepository.prendreEnCharge)
            .not.toHaveBeenCalled();
    });

    test("doit refuser un technicien avec une mission active", async () => {

        // Arrange
        userRepository.findById.mockResolvedValue(technicien);

        interventionRepository.existsMissionActive
            .mockResolvedValue({ _id: interventionId });

        // Act & Assert
        await expect(
            interventionService.prendreEnCharge(
                interventionId,
                technicienId,
                5
            )
        ).rejects.toMatchObject({
            message: "Vous avez déjà une mission active",
            statusCode: 409
        });

        expect(interventionRepository.prendreEnCharge)
            .not.toHaveBeenCalled();
    });

    test("doit refuser un technicien sans position", async () => {

        // Arrange
        userRepository.findById.mockResolvedValue({
            ...technicien,
            location: null,
            positionMajLe: null
        });

        // Act & Assert
        await expect(
            interventionService.prendreEnCharge(
                interventionId,
                technicienId,
                5
            )
        ).rejects.toMatchObject({
            message: "Veuillez enregistrer votre position",
            statusCode: 409
        });
    });

    test("doit refuser une intervention indisponible ou hors du rayon", async () => {

        // Arrange
        userRepository.findById.mockResolvedValue(technicien);

        interventionRepository.existsMissionActive
            .mockResolvedValue(null);

        interventionRepository.prendreEnCharge
            .mockResolvedValue(null);

        // Act & Assert
        await expect(
            interventionService.prendreEnCharge(
                interventionId,
                technicienId,
                5
            )
        ).rejects.toMatchObject({
            message: "Intervention indisponible ou hors du rayon",
            statusCode: 409
        });
    });

    test("doit gérer une erreur de clé dupliquée MongoDB", async () => {

        // Arrange
        userRepository.findById.mockResolvedValue(technicien);

        interventionRepository.existsMissionActive
            .mockResolvedValue(null);

        interventionRepository.prendreEnCharge
            .mockRejectedValue({ code: 11000 });

        // Act & Assert
        await expect(
            interventionService.prendreEnCharge(
                interventionId,
                technicienId,
                5
            )
        ).rejects.toMatchObject({
            message: "Vous avez déjà une mission active",
            statusCode: 409
        });
    });

    // RECHERCHE GEOGRAPHIQUE

    test("doit rechercher les interventions proches", async () => {

        // Arrange
        userRepository.findById.mockResolvedValue(technicien);

        interventionRepository.existsMissionActive
            .mockResolvedValue(null);

        const interventions = [
            {
                _id: interventionId,
                titre: "Panne réseau",
                distanceKm: 0.74
            }
        ];

        interventionRepository.findProches
            .mockResolvedValue(interventions);

        // Act
        const result =
            await interventionService.getInterventionsProches(
                technicienId,
                5
            );

        // Assert
        expect(result).toEqual(interventions);

        expect(interventionRepository.findProches)
            .toHaveBeenCalledWith(location, 5);
    });

    test("doit refuser un rayon supérieur à 50 km", async () => {

        // Act & Assert
        await expect(
            interventionService.getInterventionsProches(
                technicienId,
                60
            )
        ).rejects.toMatchObject({
            statusCode: 400
        });

        expect(userRepository.findById)
            .not.toHaveBeenCalled();
    });

    // TRANSITIONS DE STATUT

    test("doit démarrer une intervention affectée", async () => {

        // Arrange
        interventionRepository.findOne.mockResolvedValue({
            _id: interventionId,
            technicienId,
            statut: "affectee"
        });

        interventionRepository.updateStatut.mockResolvedValue({
            _id: interventionId,
            statut: "en_cours"
        });

        // Act
        const result = await interventionService.updateStatut(
            interventionId,
            technicienId,
            "en_cours"
        );

        // Assert
        expect(result.statut).toBe("en_cours");

        expect(interventionRepository.updateStatut)
            .toHaveBeenCalledWith(
                interventionId,
                technicienId,
                "affectee",
                "en_cours"
            );
    });

    test("doit refuser la clôture directe depuis affectee", async () => {

        // Arrange
        interventionRepository.findOne.mockResolvedValue({
            _id: interventionId,
            technicienId,
            statut: "affectee"
        });

        interventionRepository.updateStatut
            .mockResolvedValue(null);

        // Act & Assert
        await expect(
            interventionService.updateStatut(
                interventionId,
                technicienId,
                "terminee"
            )
        ).rejects.toMatchObject({
            message: "Transition de statut interdite",
            statusCode: 409
        });

        expect(interventionRepository.updateStatut)
            .toHaveBeenCalledWith(
                interventionId,
                technicienId,
                "en_cours",
                "terminee"
            );
    });

    test("doit clôturer une intervention en cours", async () => {

        // Arrange
        interventionRepository.findOne.mockResolvedValue({
            _id: interventionId,
            technicienId,
            statut: "en_cours"
        });

        interventionRepository.updateStatut.mockResolvedValue({
            _id: interventionId,
            statut: "terminee",
            dateCloture: new Date()
        });

        // Act
        const result = await interventionService.updateStatut(
            interventionId,
            technicienId,
            "terminee"
        );

        // Assert
        expect(result.statut).toBe("terminee");
        expect(result.dateCloture).toBeInstanceOf(Date);

        expect(interventionRepository.updateStatut)
            .toHaveBeenCalledWith(
                interventionId,
                technicienId,
                "en_cours",
                "terminee"
            );
    });

    test("doit refuser une intervention non affectée au technicien", async () => {

        // Arrange
        interventionRepository.findOne.mockResolvedValue(null);

        // Act & Assert
        await expect(
            interventionService.updateStatut(
                interventionId,
                technicienId,
                "en_cours"
            )
        ).rejects.toMatchObject({
            message: "Intervention introuvable",
            statusCode: 404
        });

        expect(interventionRepository.findOne)
            .toHaveBeenCalledWith({
                _id: interventionId,
                technicienId
            });

        expect(interventionRepository.updateStatut)
            .not.toHaveBeenCalled();
    });

    // NOTES

    test("doit permettre au technicien affecté d'ajouter une note", async () => {

        // Arrange
        const user = {
            id: technicienId,
            role: "technicien"
        };

        interventionRepository.findOne.mockResolvedValue({
            _id: interventionId,
            statut: "en_cours"
        });

        interventionRepository.addNote.mockResolvedValue({
            _id: interventionId,
            notes: [
                {
                    texte: "Diagnostic effectué",
                    auteurId: technicienId
                }
            ]
        });

        // Act
        const result = await interventionService.addNote(
            interventionId,
            user,
            "  Diagnostic effectué  "
        );

        // Assert
        expect(result.notes).toHaveLength(1);

        expect(interventionRepository.addNote)
            .toHaveBeenCalledWith(
                interventionId,
                user,
                "Diagnostic effectué"
            );
    });

    test("doit permettre au client propriétaire d'ajouter une note", async () => {

        // Arrange
        const user = {
            id: clientId,
            role: "client"
        };

        interventionRepository.findOne.mockResolvedValue({
            _id: interventionId,
            statut: "a_prendre_en_charge"
        });

        interventionRepository.addNote.mockResolvedValue({
            notes: [
                {
                    texte: "La panne persiste",
                    auteurId: clientId
                }
            ]
        });

        // Act
        const result = await interventionService.addNote(
            interventionId,
            user,
            "La panne persiste"
        );

        // Assert
        expect(result.notes).toHaveLength(1);

        expect(interventionRepository.findOne)
            .toHaveBeenCalledWith({
                _id: interventionId,
                clientId
            });

        expect(interventionRepository.addNote)
            .toHaveBeenCalledWith(
                interventionId,
                user,
                "La panne persiste"
            );
    });

    test("doit refuser une note après clôture", async () => {

        // Arrange
        const user = {
            id: technicienId,
            role: "technicien"
        };

        interventionRepository.findOne.mockResolvedValue({
            _id: interventionId,
            statut: "terminee"
        });

        // Act & Assert
        await expect(
            interventionService.addNote(
                interventionId,
                user,
                "Nouvelle note"
            )
        ).rejects.toMatchObject({
            message: "Cette intervention est déjà terminée",
            statusCode: 409
        });

        expect(interventionRepository.addNote)
            .not.toHaveBeenCalled();
    });

});