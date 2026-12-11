import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getInterventions } from "../../api/interventionApi";

import "./MesInterventions.css";

const statuts = {
    affectee: "Affectée",
    en_cours: "En cours",
    terminee: "Terminée"
};

export default function MesInterventions() {

    const [interventions, setInterventions] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [statut, setStatut] = useState("");

    useEffect(() => {
        setLoading(true);
        setError("");

        getInterventions(statut ? { statut } : {})
            .then(setInterventions)
            .catch(err => {
                setError(
                    err.response?.data?.message ||
                    "Impossible de charger les interventions"
                );
            })
            .finally(() => setLoading(false));

    }, [statut]);

    return (
        <div className="missions-page">

            <h1>Mes interventions</h1>
            <p>Consultez et gérez vos missions terrain.</p>

            <select
                value={statut}
                onChange={e => setStatut(e.target.value)}
            >
                <option value="">Tous les statuts</option>
                <option value="affectee">Affectées</option>
                <option value="en_cours">En cours</option>
                <option value="terminee">Terminées</option>
            </select>

            {error && <p className="missions-error">{error}</p>}

            {loading && <p>Chargement...</p>}

            {!loading && interventions.length === 0 && (
                <p>Aucune intervention trouvée.</p>
            )}

            <div className="missions-grid">

                {interventions.map(intervention => (

                    <article
                        className="mission-card"
                        key={intervention._id}
                    >

                        <span className={`mission-status ${intervention.statut}`}>
                            {statuts[intervention.statut]}
                        </span>

                        <h2>{intervention.titre}</h2>

                        <p>Site : {intervention.siteId?.nom}</p>

                        <p>Secteur : {intervention.secteurId?.libelle}</p>

                        <Link
                            className="mission-button"
                            to={`/technicien/interventions/${intervention._id}`}
                        >
                            Voir détail
                        </Link>

                    </article>

                ))}

            </div>

        </div>
    );
}