const express = require("express");

const statistiqueController = require("../controllers/statistiqueController");

const authenticate = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const router = express.Router();

/**
 * @swagger
 * /api/statistiques/secteurs:
 *   get:
 *     summary: Statistiques des interventions par secteur
 *     tags: [Statistiques]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: dateDebut
 *         schema:
 *           type: string
 *           format: date
 *         example: "2026-12-01"
 *       - in: query
 *         name: dateFin
 *         schema:
 *           type: string
 *           format: date
 *         example: "2026-12-11"
 *     responses:
 *       200:
 *         description: Statistiques par secteur du client connecté
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   secteurId:
 *                     type: string
 *                   secteur:
 *                     type: string
 *                   code:
 *                     type: string
 *                   actif:
 *                     type: boolean
 *                   total:
 *                     type: integer
 *                   terminees:
 *                     type: integer
 *                   delaiMoyenMinutes:
 *                     type: number
 *                     nullable: true
 *       400:
 *         description: Période invalide
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 */
router.get(
    "/secteurs",
    authenticate,
    authorize("client"),
    statistiqueController.getStatistiquesSecteurs
);

module.exports = router;