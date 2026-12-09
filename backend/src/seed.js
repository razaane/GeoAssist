require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");
const Secteur = require("./models/Secteur");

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

    } catch (err) {
        console.error(err.message);
    } finally {
        await mongoose.disconnect();
    }
}

seed();