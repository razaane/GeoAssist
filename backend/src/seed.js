require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");
const Secteur = require("./models/Secteur");
const Site = require("./models/Site");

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

    } catch (err) {
        console.error(err.message);
    } finally {
        await mongoose.disconnect();
    }
}

seed();