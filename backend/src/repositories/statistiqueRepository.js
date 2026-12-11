const mongoose = require("mongoose");
const Intervention = require("../models/Intervention");

async function getStatistiquesSecteurs(clientId, debut, fin) {

    const filtre = {
        clientId: new mongoose.Types.ObjectId(clientId)
    };

    if (debut || fin) {

        filtre.createdAt = {};

        if (debut) {
            filtre.createdAt.$gte = debut;
        }

        if (fin) {
            filtre.createdAt.$lte = fin;
        }
    }

    return Intervention.aggregate([

        {
            $match: filtre
        },

        {
            $group: {

                _id: "$secteurId",

                total: {
                    $sum: 1
                },

                terminees: {
                    $sum: {
                        $cond: [
                            { $eq: ["$statut", "terminee"] },
                            1,
                            0
                        ]
                    }
                },

                delaiMoyenMinutes: {
                    $avg: {
                        $cond: [
                            {
                                $and: [
                                    { $eq: ["$statut", "terminee"] },
                                    { $ne: ["$dateCloture", null] }
                                ]
                            },
                            {
                                $divide: [
                                    {
                                        $subtract: [
                                            "$dateCloture",
                                            "$createdAt"
                                        ]
                                    },
                                    60000
                                ]
                            },
                            null
                        ]
                    }
                }

            }
        },

        {
            $lookup: {
                from: "secteurs",
                localField: "_id",
                foreignField: "_id",
                as: "secteur"
            }
        },

        {
            $unwind: "$secteur"
        },

        {
            $project: {
                _id: 0,
                secteurId: "$_id",
                code: "$secteur.code",
                secteur: "$secteur.libelle",
                actif: "$secteur.actif",
                total: 1,
                terminees: 1,
                delaiMoyenMinutes: {
                    $round: ["$delaiMoyenMinutes", 2]
                }
            }
        },

        {
            $sort: {
                secteur: 1
            }
        }

    ]);
}

module.exports = {
    getStatistiquesSecteurs
};