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

/**
 * @swagger
 * /api/interventions/proches:
 *   get:
 *     summary: Rechercher les interventions proches
 *     tags: [Interventions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: rayon
 *         required: true
 *         description: Rayon de recherche en kilomètres
 *         schema:
 *           type: number
 *           minimum: 0.1
 *           maximum: 50
 *           example: 5
 *     responses:
 *       200:
 *         description: Liste des interventions proches (maximum 5)
 *       400:
 *         description: Rayon invalide
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès réservé aux techniciens
 *       404:
 *         description: Technicien introuvable
 *       409:
 *         description: Technicien non éligible
 */
router.get(
    "/proches",
    authorize("technicien"),
    interventionController.getInterventionsProches
);


router.get(
    "/:id",
    authorize("client", "technicien"),
    interventionController.getInterventionById
);

/**
 * @swagger
 * /api/interventions/{id}/statut:
 *   patch:
 *     summary: Modifier le statut d'une intervention
 *     tags: [Interventions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [statut]
 *             properties:
 *               statut:
 *                 type: string
 *                 enum: [en_cours, terminee]
 *     responses:
 *       200:
 *         description: Statut mis à jour
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 *       404:
 *         description: Intervention introuvable
 *       409:
 *         description: Transition interdite
 */
router.patch(
    "/:id/statut",
    authorize("technicien"),
    interventionController.updateStatut
);


/**
 * @swagger
 * /api/interventions/{id}/notes:
 *   post:
 *     summary: Ajouter une note à une intervention
 *     description: Accessible au client propriétaire ou au technicien affecté avant clôture.
 *     tags: [Interventions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [texte]
 *             properties:
 *               texte:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 1000
 *                 example: Informations complémentaires sur la panne
 *     responses:
 *       200:
 *         description: Note ajoutée
 *       400:
 *         description: Note invalide
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 *       404:
 *         description: Intervention introuvable
 *       409:
 *         description: Ajout de note interdit
 */
router.post(
    "/:id/notes",
    authorize("client", "technicien"),
    interventionController.addNote
);
/**
 * @swagger
 * /api/interventions/{id}/prise-en-charge:
 *   patch:
 *     summary: Prendre en charge une intervention proche
 *     tags: [Interventions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [rayon]
 *             properties:
 *               rayon:
 *                 type: number
 *                 minimum: 0.1
 *                 maximum: 50
 *                 example: 5
 *     responses:
 *       200:
 *         description: Intervention affectée
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Accès interdit
 *       404:
 *         description: Technicien introuvable
 *       409:
 *         description: Intervention indisponible ou technicien non éligible
 */
router.patch(
    "/:id/prise-en-charge",
    authorize("technicien"),
    interventionController.prendreEnCharge
);
module.exports = router;