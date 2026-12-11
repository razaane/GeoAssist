const express = require("express");
const interventionController = require("../controllers/interventionController");
const authenticate = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /api/interventions:
 *   post:
 *     summary: Créer une intervention
 *     tags: [Interventions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [titre, description, siteId]
 *             properties:
 *               titre:
 *                 type: string
 *               description:
 *                 type: string
 *               siteId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Intervention créée
 *       400:
 *         description: Données invalides ou secteur inactif
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 *       404:
 *         description: Site introuvable
 *
 *   get:
 *     summary: Consulter mes interventions
 *     tags: [Interventions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: statut
 *         schema:
 *           type: string
 *           enum: [a_prendre_en_charge, affectee, en_cours, terminee]
 *       - in: query
 *         name: secteurId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des interventions
 *       400:
 *         description: Filtre invalide
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 *
 * /api/interventions/{id}:
 *   get:
 *     summary: Consulter le détail d'une intervention
 *     tags: [Interventions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Détail de l'intervention
 *       400:
 *         description: Identifiant invalide
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 *       404:
 *         description: Intervention introuvable
 */
router.post(
    "/",
    authorize("client"),
    interventionController.createIntervention
);

router.get(
    "/",
    authorize("client", "technicien"),
    interventionController.getInterventions
);

router.get(
    "/:id",
    authorize("client", "technicien"),
    interventionController.getInterventionById
);

module.exports = router;