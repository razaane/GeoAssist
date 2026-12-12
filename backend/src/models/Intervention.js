const mongoose = require("mongoose");

const interventionSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    siteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Site",
        required: true
    },
    secteurId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Secteur",
        required: true
    },
    technicienId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    localisation: {
        type: {
            type: String,
            enum: ["Point"],
            default: "Point",
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },

    statut: {
        type: String,
        enum: [
            "a_prendre_en_charge",
            "affectee",
            "en_cours",
            "terminee"
        ],
        default: "a_prendre_en_charge"
    },

    dateCloture: {
        type: Date,
        default: null
    },

    historique: [{
        statut: {
            type: String,
            enum: [
                "a_prendre_en_charge",
                "affectee",
                "en_cours",
                "terminee"
            ],
            required: true
        },
        auteurId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        date: {
            type: Date,
            default: Date.now
        }
    }],

    notes: [{
        texte: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1000
        },
        auteurId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        date: {
            type: Date,
            default: Date.now
        }
    }]

}, {
    timestamps: true
});

interventionSchema.index(
    { localisation: "2dsphere" },
    { technicienId: 1 },
    {
        unique: true,
        partialFilterExpression: {
            statut: {
                $in: ["affectee", "en_cours"]
            }
        }
    }

);


module.exports = mongoose.model(
    "Intervention",
    interventionSchema
);