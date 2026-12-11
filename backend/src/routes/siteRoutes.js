const express = require("express");
const siteController = require("../controllers/siteController");
const authenticate = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const router = express.Router();

// Toutes les routes sont réservées aux clients authentifiés
router.use(authenticate, authorize("client"));

/**
 * @swagger
 * tags:
 *   name: Sites
 *   description: Gestion des sites clients
 */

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
 *         description: Liste des sites récupérée
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 */
router.get("/", siteController.getSites);

/**
 * @swagger
 * /api/sites:
 *   post:
 *     summary: Créer un nouveau site
 *     tags: [Sites]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               adresse:
 *                 type: string
 *               secteurId:
 *                 type: string
 *               localisation:
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                     example: Point
 *                   coordinates:
 *                     type: array
 *                     items:
 *                       type: number
 *                     example: [-8.0103, 31.6345]
 *     responses:
 *       201:
 *         description: Site créé avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 */
router.post("/", siteController.createSite);

/**
 * @swagger
 * /api/sites/{id}:
 *   patch:
 *     summary: Modifier un site existant
 *     tags: [Sites]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identifiant du site
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               adresse:
 *                 type: string
 *               secteurId:
 *                 type: string
 *               localisation:
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                     example: Point
 *                   coordinates:
 *                     type: array
 *                     items:
 *                       type: number
 *                     example: [-8.0103, 31.6345]
 *     responses:
 *       200:
 *         description: Site modifié avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 *       404:
 *         description: Site introuvable
 */
router.patch("/:id", siteController.updateSite);

module.exports = router;