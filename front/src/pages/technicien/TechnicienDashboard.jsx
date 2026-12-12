import { useEffect, useState } from "react";
import {
    MapPin,
    LocateFixed,
    Activity,
    Save,
    Lock
} from "lucide-react";

import { getInterventions } from "../../api/interventionApi";
import SiteMap from "../../components/sites/SiteMap";

import {
    updatePosition,
    updateDisponibilite,
    getTechnicienProfile
} from "../../api/technicienApi";

import "./TechnicienDashboard.css";

export default function TechnicienDashboard() {

    const [technicien, setTechnicien] = useState(null);
    const [coordinates, setCoordinates] = useState(null);
    const [manualMode, setManualMode] = useState(false);
    const [missionActive, setMissionActive] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    // Charger le profil du technicien
    useEffect(() => {

        getTechnicienProfile()
            .then(data => {

                setTechnicien(data);

                if (data.location?.coordinates?.length === 2) {
                    setCoordinates(data.location.coordinates);
                }

            })
            .catch(() => {
                setError("Impossible de charger votre profil");
            });

    }, []);

    // Vérifier si le technicien possède une mission active
    useEffect(() => {

        getInterventions()
            .then(data => {

                const active = data.some(intervention =>
                    ["affectee", "en_cours"].includes(
                        intervention.statut
                    )
                );

                setMissionActive(active);

            })
            .catch(() => {
                setError(
                    "Impossible de vérifier les missions actives"
                );
            });

    }, []);

    // GEO-97 : Enregistrer la position
    async function savePosition(coords) {

        setError("");
        setSuccess("");
        setLoading(true);

        try {

            const data = await updatePosition(coords);

            setTechnicien(data);
            setCoordinates(data.location.coordinates);
            setManualMode(false);

            setSuccess("Position enregistrée avec succès");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Impossible d'enregistrer la position"
            );

        } finally {
            setLoading(false);
        }
    }

    // GEO-99 : Récupérer la position GPS
    function handleGPS() {

        setError("");
        setSuccess("");

        if (!navigator.geolocation) {

            setError("Géolocalisation non supportée");
            setManualMode(true);

            return;
        }

        setLoading(true);

        navigator.geolocation.getCurrentPosition(

            position => {

                const coords = [
                    position.coords.longitude,
                    position.coords.latitude
                ];

                savePosition(coords);

            },

            () => {

                setError(
                    "Position GPS inaccessible. Sélectionnez votre position sur la carte."
                );

                setManualMode(true);
                setLoading(false);

            },

            {
                enableHighAccuracy: true,
                timeout: 10000
            }
        );
    }

    // GEO-101 : Modifier la disponibilité
    async function handleDisponibilite() {

        setError("");
        setSuccess("");

        if (loading || missionActive === null) {
            return;
        }

        if (missionActive && technicien.disponible) {

            setError(
                "Vous devez terminer votre mission avant de devenir indisponible."
            );

            return;
        }

        setLoading(true);

        try {

            const data = await updateDisponibilite(
                !technicien.disponible
            );

            setTechnicien(data);
            setSuccess("Disponibilité mise à jour");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Impossible de modifier la disponibilité"
            );

        } finally {
            setLoading(false);
        }
    }

    if (!technicien) {
        return <p>{error || "Chargement..."}</p>;
    }

    const disponibiliteBloquee =
        missionActive && technicien.disponible;

    return (
        <div className="tech-dashboard">

            <div className="tech-heading">

                <h1>Bienvenue, {technicien.name}</h1>

                <p>
                    Gérez votre disponibilité et votre position.
                </p>

            </div>

            {error && (
                <div className="tech-error">{error}</div>
            )}

            {success && (
                <div className="tech-success">{success}</div>
            )}

            <div className="tech-grid">

                {/* Disponibilité */}
                <section className="tech-card">

                    <Activity size={25} color="#4ade80" />

                    <h2>Ma disponibilité</h2>

                    <div className="tech-availability">

                        <span>
                            {technicien.disponible
                                ? "Disponible"
                                : "Indisponible"}
                        </span>

                        <button
                            type="button"
                            role="switch"
                            aria-checked={technicien.disponible}
                            aria-label="Disponibilité"
                            className={`tech-toggle ${
                                technicien.disponible ? "active" : ""
                            }`}
                            onClick={handleDisponibilite}
                            disabled={
                                loading ||
                                missionActive === null ||
                                disponibiliteBloquee
                            }
                        >
                            <span />
                        </button>

                    </div>

                    <p>
                        {missionActive
                            ? "Vous avez actuellement une mission active."
                            : missionActive === null
                                ? "Vérification des missions..."
                                : technicien.disponible
                                    ? "Vous êtes disponible pour les interventions."
                                    : "Vous ne pouvez pas prendre de nouvelles interventions."}
                    </p>

                    {disponibiliteBloquee && (

                        <div className="availability-warning">

                            <Lock size={18} />

                            <div>

                                <strong>Disponibilité verrouillée</strong>

                                <p>
                                    Vous devez terminer votre intervention
                                    avant de devenir indisponible.
                                </p>

                            </div>

                        </div>

                    )}

                </section>

                {/* Dernière position */}
                <section className="tech-card">

                    <MapPin size={25} color="#60a5fa" />

                    <h2>Dernière position</h2>

                    {technicien.location?.coordinates?.length === 2 ? (

                        <>
                            <p>
                                Latitude : {technicien.location.coordinates[1]}
                            </p>

                            <p>
                                Longitude : {technicien.location.coordinates[0]}
                            </p>

                            <p>
                                Mise à jour : {
                                    technicien.positionMajLe
                                        ? new Date(technicien.positionMajLe)
                                            .toLocaleString("fr-FR")
                                        : "Non renseignée"
                                }
                            </p>
                        </>

                    ) : (

                        <p>Aucune position enregistrée.</p>

                    )}

                </section>

            </div>

            {/* Localisation */}
            <section className="tech-card">

                <h2>Ma localisation</h2>

                <div className="tech-actions">

                    <button
                        type="button"
                        className="tech-button"
                        onClick={handleGPS}
                        disabled={loading}
                    >
                        <LocateFixed size={18} />
                        Utiliser ma position GPS
                    </button>

                    <button
                        type="button"
                        className="tech-button secondary"
                        disabled={loading}
                        onClick={() => {

                            setManualMode(true);

                            setCoordinates(
                                technicien.location?.coordinates?.length === 2
                                    ? technicien.location.coordinates
                                    : null
                            );

                            setError("");
                            setSuccess("");

                        }}
                    >
                        <MapPin size={18} />
                        Position manuelle
                    </button>

                </div>

                {manualMode && (
                    <p>
                        Cliquez sur la carte pour choisir votre position.
                    </p>
                )}

                <SiteMap
                    coordinates={coordinates}
                    onSelect={
                        manualMode && !loading
                            ? setCoordinates
                            : undefined
                    }
                />

                {manualMode && (

                    <button
                        type="button"
                        className="tech-button"
                        disabled={coordinates?.length !== 2 || loading}
                        onClick={() => savePosition(coordinates)}
                    >
                        <Save size={18} />
                        Enregistrer ma position
                    </button>

                )}

            </section>

        </div>
    );
}