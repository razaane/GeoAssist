import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getInterventionById } from "../../api/interventionApi";
import SiteMap from "../../components/sites/SiteMap";
import "./Interventions.css";

const statuts = {
    a_prendre_en_charge: "À prendre en charge",
    affectee: "Affectée",
    en_cours: "En cours",
    terminee: "Terminée"
};

export default function InterventionDetail() {

    const { id } = useParams();

    const [intervention, setIntervention] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        setError("");

        getInterventionById(id)
            .then(setIntervention)
            .catch(err => {
                setError(
                    err.response?.data?.message ||
                    "Intervention introuvable"
                );
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>{error}</p>;
    if (!intervention) return null;

    return (
        <div className="interventions-page">

            <Link to="/client/interventions">
                ← Retour aux interventions
            </Link>

            <div className="interventions-header">
                <h1>{intervention.titre}</h1>

                <span className={`status ${intervention.statut}`}>
                    {statuts[intervention.statut]}
                </span>
            </div>

            <div className="interventions-grid">

                <section className="intervention-panel">
                    <h2>Informations</h2>

                    <p>Description : {intervention.description}</p>
                    <p>Site : {intervention.siteId?.nom}</p>
                    <p>Adresse : {intervention.siteId?.adresse}</p>
                    <p>Secteur : {intervention.secteurId?.libelle}</p>

                    <p>
                        Technicien : {
                            intervention.technicienId?.name ||
                            "Non affecté"
                        }
                    </p>

                    <p>
                        Création : {
                            new Date(intervention.createdAt)
                                .toLocaleString("fr-FR")
                        }
                    </p>

                    {intervention.dateCloture && (
                        <p>
                            Clôture : {
                                new Date(intervention.dateCloture)
                                    .toLocaleString("fr-FR")
                            }
                        </p>
                    )}
                </section>

                <section className="intervention-panel">
                    <h2>Localisation</h2>

                    <SiteMap
                        coordinates={
                            intervention.localisation.coordinates
                        }
                    />
                </section>

            </div>

            <section className="intervention-panel">

                <h2>Historique des statuts</h2>

                <div className="intervention-timeline">

                    {intervention.historique.map(item => (
                        <div className="timeline-item" key={item._id}>

                            <strong>{statuts[item.statut]}</strong>

                            <p>{item.auteurId?.name}</p>

                            <small>
                                {new Date(item.date)
                                    .toLocaleString("fr-FR")}
                            </small>

                        </div>
                    ))}

                </div>

            </section>

            <section className="intervention-panel">

                <h2>Notes</h2>

                {intervention.notes.length === 0 ? (
                    <p>Aucune note pour le moment.</p>
                ) : (
                    intervention.notes.map(note => (
                        <div className="intervention-note" key={note._id}>
                            <strong>{note.auteurId?.name}</strong>
                            <p>{note.texte}</p>
                            <small>
                                {new Date(note.date)
                                    .toLocaleString("fr-FR")}
                            </small>
                        </div>
                    ))
                )}

            </section>

        </div>
    );
}