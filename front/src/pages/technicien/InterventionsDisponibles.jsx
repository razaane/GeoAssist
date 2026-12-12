import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Radar, MapPin, Search, Navigation } from "lucide-react";

import {
    getInterventionsProches,
    prendreEnCharge
} from "../../api/interventionApi";

import { getTechnicienProfile } from "../../api/technicienApi";
import NearbyMap from "../../components/technicien/NearbyMap";

import "./InterventionsDisponibles.css";

export default function InterventionsDisponibles() {

    const navigate = useNavigate();

    const [rayon, setRayon] = useState(5);
    const [rayonRecherche, setRayonRecherche] = useState(5);
    const [coordinates, setCoordinates] = useState(null);
    const [interventions, setInterventions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);
    const [accepting, setAccepting] = useState(null);
    const [confirmId, setConfirmId] = useState(null);

    // Récupérer la position du technicien
    useEffect(() => {
        getTechnicienProfile()
            .then(data => {
                setCoordinates(data.location?.coordinates);
            })
            .catch(() => {
                setError("Impossible de charger votre position");
            });
    }, []);

    // Rechercher les interventions proches
    async function handleSearch(e) {

        e.preventDefault();

        setLoading(true);
        setError("");
        setInterventions([]);
        setSearched(false);
        setConfirmId(null);

        try {

            const data = await getInterventionsProches(rayon);

            setInterventions(data);
            setRayonRecherche(Number(rayon));
            setSearched(true);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Impossible de rechercher les interventions"
            );

        } finally {
            setLoading(false);
        }
    }

    // Prendre en charge une intervention
    async function handlePriseEnCharge(id) {

        setAccepting(id);
        setError("");

        try {

            await prendreEnCharge(id, rayonRecherche);

            setConfirmId(null);

            navigate(`/technicien/interventions/${id}`);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Impossible de prendre en charge cette intervention"
            );

        } finally {
            setAccepting(null);
        }
    }

    return (
        <div className="nearby-page">

            <div className="nearby-heading">

                <h1>Interventions disponibles</h1>

                <p>
                    Retrouvez les interventions les plus proches
                    de votre dernière position.
                </p>

            </div>

            {/* Formulaire de recherche */}
            <form
                className="nearby-search"
                onSubmit={handleSearch}
            >

                <div className="nearby-title">
                    <Radar size={24} color="#60a5fa" />
                    <h2>Recherche à proximité</h2>
                </div>

                <label>Rayon de recherche (km)</label>

                <div className="nearby-controls">

                    <input
                        type="number"
                        min="0.1"
                        max="50"
                        step="0.1"
                        value={rayon}
                        onChange={e => setRayon(e.target.value)}
                        disabled={loading || accepting !== null}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading || accepting !== null}
                    >
                        <Search size={18} />

                        {loading ? "Recherche..." : "Rechercher"}

                    </button>

                </div>

                <p>Rayon autorisé : 0,1 à 50 km.</p>

            </form>

            {/* Message d'erreur */}
            {error && (
                <div className="nearby-error">
                    {error}
                </div>
            )}

            {/* Carte géographique */}
            <section className="nearby-card">

                <h2>Carte des interventions</h2>

                <NearbyMap
                    coordinates={coordinates}
                    rayon={rayonRecherche}
                    interventions={interventions}
                />

                <div className="nearby-legend">

                    <span>
                        <span className="legend-dot blue" />
                        Ma position
                    </span>

                    <span>
                        <span className="legend-dot green" />
                        Interventions proches
                    </span>

                </div>

            </section>

            {/* Nombre de résultats */}
            {searched && (
                <h2>
                    {interventions.length} intervention(s) trouvée(s)
                </h2>
            )}

            {/* Aucun résultat */}
            {searched && interventions.length === 0 && (

                <div className="nearby-empty">

                    <Radar size={40} />

                    <h3>Aucune intervention à proximité</h3>

                    <p>
                        Essayez d'augmenter le rayon de recherche.
                    </p>

                </div>

            )}

            {/* Liste des interventions */}
            <div className="nearby-grid">

                {interventions.map(intervention => (

                    <article
                        className="nearby-card"
                        key={intervention._id}
                    >

                        <div className="nearby-card-header">

                            <span className="nearby-badge">
                                Disponible
                            </span>

                            <span className="nearby-distance">

                                <Navigation size={16} />

                                {intervention.distanceKm.toFixed(2)} km

                            </span>

                        </div>

                        <h3>{intervention.titre}</h3>

                        <p>
                            <MapPin size={17} />
                            {intervention.site}
                        </p>

                        <p>
                            Secteur : {intervention.secteur}
                        </p>

                        {/* Confirmation intégrée */}
                        {confirmId === intervention._id ? (

                            <div className="nearby-confirm">

                                <h4>Confirmer la prise en charge ?</h4>

                                <p>
                                    Cette intervention vous sera affectée.
                                    Vous ne pourrez pas accepter une autre
                                    mission avant sa clôture.
                                </p>

                                <div className="nearby-confirm-actions">

                                    <button
                                        type="button"
                                        className="nearby-cancel"
                                        disabled={accepting !== null}
                                        onClick={() => setConfirmId(null)}
                                    >
                                        Annuler
                                    </button>

                                    <button
                                        type="button"
                                        className="nearby-accept"
                                        disabled={accepting !== null || loading}
                                        onClick={() =>
                                            handlePriseEnCharge(intervention._id)
                                        }
                                    >
                                        {accepting === intervention._id
                                            ? "Affectation..."
                                            : "Confirmer"}
                                    </button>

                                </div>

                            </div>

                        ) : (

                            <button
                                type="button"
                                className="nearby-accept"
                                disabled={accepting !== null || loading}
                                onClick={() => {
                                    setError("");
                                    setConfirmId(intervention._id);
                                }}
                            >
                                Prendre en charge
                            </button>

                        )}

                    </article>

                ))}

            </div>

        </div>
    );
}