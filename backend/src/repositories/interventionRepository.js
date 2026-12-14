const Intervention = require("../models/Intervention");

async function existsBySiteId(siteId) {
    return await Intervention.exists({ siteId });
}

async function create(data) {
    return await Intervention.create(data);
}

async function findAll(filters) {
    return await Intervention.find(filters)
        .populate("siteId", "nom adresse")
        .populate("secteurId", "code libelle")
        .populate("technicienId", "name")
        .sort({ createdAt: -1 });
}

async function findOne(filters) {
    return await Intervention.findOne(filters)
        .populate("siteId", "nom adresse")
        .populate("secteurId", "code libelle")
        .populate("technicienId", "name")
        .populate("historique.auteurId", "name")
        .populate("notes.auteurId", "name");
}

async function existsMissionActive(technicienId) {
    return await Intervention.exists({
        technicienId,
        statut: {
            $in: ["affectee", "en_cours"]
        }
    });
}

async function findProches(location, rayon) {
    return await Intervention.aggregate([
        {
            $geoNear: {
                near: location,
                key: "localisation",
                distanceField: "distance",
                maxDistance: rayon * 1000,
                spherical: true,
                query: {
                    statut: "a_prendre_en_charge",
                    technicienId: null
                }
            }
        },
        {
            $limit: 5
        },
        {
            $lookup: {
                from: "sites",
                localField: "siteId",
                foreignField: "_id",
                as: "site"
            }
        },
        {
            $unwind: "$site"
        },
        {
            $lookup: {
                from: "secteurs",
                localField: "secteurId",
                foreignField: "_id",
                as: "secteur"
            }
        },
        {
            $unwind: "$secteur"
        },
        { 
                $project: {
                    _id: 1,
                    titre: 1,
                    site: "$site.nom",
                    secteur: "$secteur.libelle",
                    localisation: 1,
                    distanceKm: {
                        $divide: ["$distance", 1000]
                    }
                }
        }
    ]);
}

async function updateStatut(id, technicienId, ancienStatut, nouveauStatut) {

    const date = new Date();

    const data = {
        statut: nouveauStatut
    };

    if (nouveauStatut === "terminee") {
        data.dateCloture = date;
    }

    return await Intervention.findOneAndUpdate(
        {
            _id: id,
            technicienId,
            statut: ancienStatut
        },
        {
            $set: data,
            $push: {
                historique: {
                    statut: nouveauStatut,
                    auteurId: technicienId,
                    date
                }
            }
        },
        { new: true, runValidators: true }
    );
}

async function addNote(id, user, texte) {

    const filtre = {
        _id: id,
        statut: {
            $in: user.role === "client"
                ? ["a_prendre_en_charge", "affectee", "en_cours"]
                : ["affectee", "en_cours"]
        }
    };

    if (user.role === "client") {
        filtre.clientId = user.id;
    } else {
        filtre.technicienId = user.id;
    }

    return await Intervention.findOneAndUpdate(
        filtre,
        {
            $push: {
                notes: {
                    texte,
                    auteurId: user.id,
                    date: new Date()
                }
            }
        },
        { new: true, runValidators: true }
    );
}

async function prendreEnCharge(id, technicienId, location, rayon) {

    return await Intervention.findOneAndUpdate(
        {
            _id: id,
            statut: "a_prendre_en_charge",
            technicienId: null,

            localisation: {
                $geoWithin: {
                    $centerSphere: [
                        location.coordinates,
                        rayon / 6378.1
                    ]
                }
            }
        },
        {
            $set: {
                technicienId,
                statut: "affectee"
            },
            $push: {
                historique: {
                    statut: "affectee",
                    auteurId: technicienId,
                    date: new Date()
                }
            }
        },
        {
            new: true,
            runValidators: true
        }
    );
}
module.exports = {
    existsBySiteId,
    create,
    findAll,
    findOne,
    existsMissionActive,
    findProches,
    updateStatut,
    prendreEnCharge,
    addNote
};