require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");
const Secteur = require("./models/Secteur");
const Site = require("./models/Site");
const Intervention = require("./models/Intervention");

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const motPass = await bcrypt.hash("razane77", 10);

        const users = [
            {
                name: "Client 1",
                email: "razane@gmail.com",
                motPass,
                role: "client"
            },
            {
                name: "Client 2",
                email: "mohamed@gmail.com",
                motPass,
                role: "client"
            },
            {
                name: "Technicien 1",
                email: "khaoula@gmail.com",
                motPass,
                role: "technicien"
            },
            {
                name: "Technicien 2",
                email: "rim@gmail.com",
                motPass,
                role: "technicien"
            }
        ];

        for (const user of users) {
            await User.updateOne(
                { email: user.email },
                { $setOnInsert: user },
                { upsert: true }
            );
        }
        const secteurs = [
            {
                code: "SEC01",
                libelle: "Informatique",
                actif: true
            },
            {
                code: "SEC02",
                libelle: "Électricité",
                actif: true
            },
            {
                code: "SEC03",
                libelle: "Maintenance",
                actif: false
            }
        ];

        for (const secteur of secteurs) {
            await Secteur.updateOne(
                { code: secteur.code },
                { $setOnInsert: secteur },
                { upsert: true }
            );
        }

        console.log("Secteurs seeded successfully");
        console.log("Users seeded successfully");
        const client1 = await User.findOne({
            email: "razane@gmail.com"
        });

        const client2 = await User.findOne({
            email: "mohamed@gmail.com"
        });

        const secteur1 = await Secteur.findOne({ code: "SEC01" });
        const secteur2 = await Secteur.findOne({ code: "SEC02" });

        const sites = [
            {
                nom: "Site Guéliz",
                adresse: "Guéliz, Marrakech",
                clientId: client1._id,
                secteurId: secteur1._id,
                localisation: {
                    type: "Point",
                    coordinates: [-8.0103, 31.6345]
                }
            },
            {
                nom: "Site Médina",
                adresse: "Médina, Marrakech",
                clientId: client1._id,
                secteurId: secteur2._id,
                localisation: {
                    type: "Point",
                    coordinates: [-7.9891, 31.6295]
                }
            },
            {
                nom: "Site Hivernage",
                adresse: "Hivernage, Marrakech",
                clientId: client1._id,
                secteurId: secteur1._id,
                localisation: {
                    type: "Point",
                    coordinates: [-8.0085, 31.6218]
                }
            },
            {
                nom: "Site Sidi Ghanem",
                adresse: "Sidi Ghanem, Marrakech",
                clientId: client2._id,
                secteurId: secteur2._id,
                localisation: {
                    type: "Point",
                    coordinates: [-8.0380, 31.6690]
                }
            },
            {
                nom: "Site Massira",
                adresse: "Massira, Marrakech",
                clientId: client2._id,
                secteurId: secteur1._id,
                localisation: {
                    type: "Point",
                    coordinates: [-8.0500, 31.6350]
                }
            },
            {
                nom: "Site Mhamid",
                adresse: "Mhamid, Marrakech",
                clientId: client2._id,
                secteurId: secteur2._id,
                localisation: {
                    type: "Point",
                    coordinates: [-8.0450, 31.5980]
                }
            }
        ];

        for (const site of sites) {
            await Site.updateOne(
                {
                    nom: site.nom,
                    clientId: site.clientId
                },
                {
                    $setOnInsert: site
                },
                {
                    upsert: true
                }
            );
        }

        console.log("Sites seeded successfully");

        const sitesDB = await Site.find({
            nom: {
                $in: sites.map(site => site.nom)
            },
            clientId: {
                $in: [client1._id, client2._id]
            },
            secteurId: {
                $exists: true
            },
            "localisation.coordinates": {
                $exists: true
            }
        }).sort({ nom: 1 });

        if (sitesDB.length !== 6) {
            throw new Error("Les six sites de test sont introuvables");
        }

        const techniciens = await User.find({
            role: "technicien"
        }).sort({ email: 1 });

        const exemples = [
            ["Panne électrique", "a_prendre_en_charge"],
            ["Problème réseau", "a_prendre_en_charge"],
            ["Panne imprimante", "a_prendre_en_charge"],
            ["Panne serveur", "a_prendre_en_charge"],
            ["Problème éclairage", "a_prendre_en_charge"],
            ["Maintenance équipement", "a_prendre_en_charge"],
            ["Panne climatisation", "affectee"],
            ["Problème connexion", "en_cours"],
            ["Réparation ordinateur", "terminee"],
            ["Maintenance électrique", "terminee"]
        ];

        for (let i = 0; i < exemples.length; i++) {

            const [titre, statut] = exemples[i];

            const site = sitesDB[i % 5];
            console.log("SITE :", site);
            console.log("CLIENT :", site.clientId);
            console.log("SECTEUR :", site.secteurId);
            console.log("LOCALISATION :", site.localisation);
            console.log("COORDINATES :", site.localisation?.coordinates);

            const dateCreation = new Date(
                Date.now() - (i + 1) * 86400000
            );

            let technicienId = null;
            let dateCloture = null;

            const historique = [
                {
                    statut: "a_prendre_en_charge",
                    auteurId: site.clientId,
                    date: dateCreation
                }
            ];

            if (statut !== "a_prendre_en_charge") {

                technicienId = techniciens[i % 2]._id;

                historique.push({
                    statut: "affectee",
                    auteurId: technicienId,
                    date: new Date(dateCreation.getTime() + 600000)
                });
            }

            if (statut === "en_cours" || statut === "terminee") {

                historique.push({
                    statut: "en_cours",
                    auteurId: technicienId,
                    date: new Date(dateCreation.getTime() + 1200000)
                });
            }

            if (statut === "terminee") {

                dateCloture = new Date(
                    dateCreation.getTime() + 3600000
                );

                historique.push({
                    statut: "terminee",
                    auteurId: technicienId,
                    date: dateCloture
                });
            }

            await Intervention.updateOne(
                {
                    titre,
                    siteId: site._id
                },
                {
                    $setOnInsert: {
                        titre,
                        description: `Signalement : ${titre}`,
                        clientId: site.clientId,
                        siteId: site._id,
                        secteurId: site.secteurId,
                        localisation: {
                            type: "Point",
                            coordinates: [...site.localisation.coordinates]
                        },
                        technicienId,
                        statut,
                        historique,
                        notes: [],
                        dateCloture,
                        createdAt: dateCreation,
                        updatedAt: historique[historique.length - 1].date
                    }
                },
                {
                    upsert: true,
                    timestamps: false
                }
            );
        }

        console.log("Interventions seeded successfully");

    } catch (err) {
        console.error(err.message);
    } finally {
        await mongoose.disconnect();
    }
}

seed();