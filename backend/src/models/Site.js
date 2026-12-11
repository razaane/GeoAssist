const mongoose = require("mongoose");

const siteSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
        trim: true
    },

    adresse: {
        type: String,
        required: true,
        trim: true
    },

    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    secteurId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Secteur",
        required: true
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
    }
}, {
    timestamps: true
});

siteSchema.index({ localisation: "2dsphere" });

module.exports = mongoose.model("Site", siteSchema);