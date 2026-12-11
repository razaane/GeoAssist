import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getInterventions } from "../../api/interventionApi";
import { getSites } from "../../api/siteApi";
import "./Interventions.css";

const statuts = {
    a_prendre_en_charge: "À prendre en charge",
    affectee: "Affectée",
    en_cours: "En cours",
    terminee: "Terminée"
};

export default function Interventions() {

    const [interventions, setInterventions] = useState([]);
    const [secteurs, setSecteurs] = useState([]);
    const [statut, setStatut] = useState("");
    const [secteurId, setSecteurId] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getSites()
            .then(sites => {
                const uniqueSecteurs = new Map();

                sites.forEach(site => {
                    if (site.secteurId) {
                        uniqueSecteurs.set(
                            site.secteurId._id,
                            site.secteurId
                        );
                    }
                });

                setSecteurs([...uniqueSecteurs.values()]);
            })
            .catch(() => {
                setError("Impossible de charger les secteurs");
            });
    }, []);

    useEffect(() => {

        let cancelled = false;

        const filters = {};

        if (statut) filters.statut = statut;
        if (secteurId) filters.secteurId = secteurId;

        setLoading(true);
        setError("");

        getInterventions(filters)
            .then(data => {
                if (!cancelled) setInterventions(data);
            })
            .catch(() => {
                if (!cancelled) {
                    setError("Impossible de charger les interventions");
                }
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };

    }, [statut, secteurId]);

    return (
        <div className="interventions-page">

            <div className="interventions-header">
                <h1>Mes interventions</h1>

                <Link
                    to="/client/signalement"
                    className="intervention-button"
                >
                    + Nouveau signalement
                </Link>
            </div>

            <div className="intervention-panel intervention-filters">

                <select
                    value={statut}
                    onChange={e => setStatut(e.target.value)}
                >
                    <option value="">Tous les statuts</option>

                    {Object.entries(statuts).map(([value, label]) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>

                <select
                    value={secteurId}
                    onChange={e => setSecteurId(e.target.value)}
                >
                    <option value="">Tous les secteurs</option>

                    {secteurs.map(secteur => (
                        <option
                            key={secteur._id}
                            value={secteur._id}
                        >
                            {secteur.libelle}
                        </option>
                    ))}
                </select>

                <button onClick={() => {
                    setStatut("");
                    setSecteurId("");
                }}>
                    Réinitialiser
                </button>

            </div>

            {error && <p className="intervention-error">{error}</p>}

            {loading ? (
                <p>Chargement...</p>
            ) : interventions.length === 0 ? (
                <p>Aucune intervention trouvée.</p>
            ) : (
                <div className="interventions-grid">

                    {interventions.map(intervention => (
                        <article
                            className="intervention-panel"
                            key={intervention._id}
                        >

                            <span className={`status ${intervention.statut}`}>
                                {statuts[intervention.statut]}
                            </span>

                            <h2>{intervention.titre}</h2>

                            <p>Site : {intervention.siteId?.nom}</p>

                            <p>
                                Secteur : {intervention.secteurId?.libelle}
                            </p>

                            <p>
                                {new Date(intervention.createdAt)
                                    .toLocaleDateString("fr-FR")}
                            </p>

                            <Link
                                className="intervention-button"
                                to={`/client/interventions/${intervention._id}`}
                            >
                                Voir détail
                            </Link>

                        </article>
                    ))}

                </div>
            )}

        </div>
    );
}