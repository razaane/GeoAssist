const express = require("express");
const siteController = require("../controllers/siteController");
const authenticate = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const router = express.Router();

/**
 * @swagger
 * /api/sites:
 *   get:
 *     summary: Récupérer les sites du client connecté
 *     tags: [Sites]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des sites du client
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
    siteController.getSites
);

module.exports = router;