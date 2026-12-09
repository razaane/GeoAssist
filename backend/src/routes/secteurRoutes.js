const express = require("express");
const secteurController = require("../controllers/secteurController");
const authenticate = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const router = express.Router();

/**
 * @swagger
 * /api/secteurs:
 *   get:
 *     summary: Récupérer les secteurs actifs
 *     tags: [Secteurs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des secteurs actifs
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 *       500:
 *         description: Erreur serveur
 */
router.get(
    "/",
    authenticate,
    authorize("client"),
    secteurController.getSecteursActifs
);

module.exports = router;