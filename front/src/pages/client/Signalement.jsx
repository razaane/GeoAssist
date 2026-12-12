import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getSites } from "../../api/siteApi";
import { createIntervention } from "../../api/interventionApi";
import "./Interventions.css";

export default function Signalement() {

    const [sites, setSites] = useState([]);
    const [titre, setTitre] = useState("");
    const [description, setDescription] = useState("");
    const [siteId, setSiteId] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        getSites()
            .then(data => {
                setSites(
                    data.filter(site => site.secteurId?.actif)
                );
            })
            .catch(() => {
                setError("Impossible de charger les sites");
            });
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const intervention = await createIntervention({
                titre,
                description,
                siteId
            });

            navigate(`/client/interventions/${intervention._id}`);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Erreur lors du signalement"
            );
        } finally {
            setLoading(false);
        }
    }

    const selectedSite = sites.find(
        site => site._id === siteId
    );

    return (
        <div className="interventions-page">

            <h1>Signaler une panne</h1>

            <p className="page-description">
                Créez une demande d'intervention sur votre site.
            </p>

            {error && <p className="intervention-error">{error}</p>}

            <form
                className="intervention-panel intervention-form"
                onSubmit={handleSubmit}
            >

                <label>Site concerné</label>

                <select
                    value={siteId}
                    onChange={e => setSiteId(e.target.value)}
                    required
                >
                    <option value="">Sélectionner un site</option>

                    {sites.map(site => (
                        <option key={site._id} value={site._id}>
                            {site.nom}
                        </option>
                    ))}
                </select>

                {selectedSite && (
                    <div className="site-information">
                        <p>Adresse : {selectedSite.adresse}</p>
                        <p>
                            Secteur : {selectedSite.secteurId.libelle}
                        </p>
                    </div>
                )}

                <label>Titre</label>

                <input
                    value={titre}
                    onChange={e => setTitre(e.target.value)}
                    placeholder="Ex : Panne électrique"
                    required
                />

                <label>Description</label>

                <textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Décrivez le problème rencontré..."
                    rows={6}
                    required
                />

                <button disabled={loading}>
                    {loading ? "Envoi..." : "Envoyer le signalement"}
                </button>

            </form>

        </div>
    );
}