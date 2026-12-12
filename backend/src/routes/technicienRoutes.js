const express = require("express");
const technicienController = require("../controllers/technicienController");
const authenticate = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const router = express.Router();

router.use(authenticate, authorize("technicien"));

/**
 * @swagger
 * /api/techniciens/me/position:
 *   patch:
 *     summary: Mettre à jour la position du technicien
 *     tags: [Techniciens]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [localisation]
 *             properties:
 *               localisation:
 *                 type: object
 *                 required: [type, coordinates]
 *                 properties:
 *                   type:
 *                     type: string
 *                     enum: [Point]
 *                   coordinates:
 *                     type: array
 *                     items:
 *                       type: number
 *                     minItems: 2
 *                     maxItems: 2
 *                     example: [-7.9811, 31.6295]
 *     responses:
 *       200:
 *         description: Position et horodatage mis à jour
 *       400:
 *         description: Position géographique invalide
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès réservé aux techniciens
 */
router.patch("/me/position", technicienController.updatePosition);
/**
 * @swagger
 * /api/techniciens/me/disponibilite:
 *   patch:
 *     summary: Modifier la disponibilité du technicien
 *     tags: [Techniciens]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [disponible]
 *             properties:
 *               disponible:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Disponibilité mise à jour
 *       400:
 *         description: Disponibilité invalide
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès réservé aux techniciens
 */
router.patch("/me/disponibilite", technicienController.updateDisponibilite);


module.exports = router;