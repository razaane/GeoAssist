const express = require("express")
const authController = require("../controllers/authController")
const router = express.Router()
const { loginSchema } = require("../validators/authValidator");
const validate = require("../middlewares/validateMiddleware");
const authenticate = require("../middlewares/authMiddleware");

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Connexion utilisateur
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - motPass
 *             properties:
 *               email:
 *                 type: string
 *                 example: razane@gmail.com
 *               motPass:
 *                 type: string
 *                 example: "razane77"
 *     responses:
 *       200:
 *         description: Connexion réussie
 *       400:
 *         description: Champs obligatoires manquants
 *       401:
 *         description: Identifiants incorrects
 *       500:
 *         description: Erreur serveur
 */
router.post("/login",validate(loginSchema),authController.login)

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Récupérer le profil de l'utilisateur connecté
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil utilisateur récupéré
 *       401:
 *         description: Non authentifié
 *       404:
 *         description: Utilisateur introuvable
 *       500:
 *         description: Erreur serveur
 */
router.get("/me", authenticate, authController.getMe);
module.exports=router

