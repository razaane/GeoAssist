import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import {
    getInterventionById,
    updateStatut,
    addNote
} from "../../api/interventionApi";

import SiteMap from "../../components/sites/SiteMap";
import "./MesInterventions.css";

const statuts = {
    a_prendre_en_charge: "À prendre en charge",
    affectee: "Affectée",
    en_cours: "En cours",
    terminee: "Terminée"
};

export default function MissionDetail() {

    const { id } = useParams();

    const [intervention, setIntervention] = useState(null);
    const [texte, setTexte] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [confirmClose, setConfirmClose] = useState(false);
    const [loading, setLoading] = useState(false);

    async function loadIntervention() {
        const data = await getInterventionById(id);
        setIntervention(data);
    }

    useEffect(() => {
        loadIntervention().catch(err => {
            setError(
                err.response?.data?.message ||
                "Impossible de charger la mission"
            );
        });
    }, [id]);

    // Modifier le statut
    async function handleStatut(statut) {

        setLoading(true);
        setError("");
        setSuccess("");

        try {

            await updateStatut(id, statut);
            await loadIntervention();

            setConfirmClose(false);

            setSuccess(
                statut === "terminee"
                    ? "Intervention terminée avec succès"
                    : "Intervention démarrée avec succès"
            );

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Impossible de modifier le statut"
            );

        } finally {
            setLoading(false);
        }
    }

    // Ajouter une note
    async function handleNote(e) {

        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {

            await addNote(id, texte.trim());
            await loadIntervention();

            setTexte("");
            setSuccess("Note ajoutée avec succès");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Impossible d'ajouter la note"
            );

        } finally {
            setLoading(false);
        }
    }

    if (!intervention) {
        return <p>{error || "Chargement..."}</p>;
    }

    return (
        <div className="missions-page">

            <Link
                className="mission-back"
                to="/technicien/interventions"
            >
                ← Retour aux missions
            </Link>

            <h1>{intervention.titre}</h1>

            {error && (
                <p className="missions-error">{error}</p>
            )}

            {success && (
                <p className="missions-success">{success}</p>
            )}

            {/* Informations */}
            <section className="mission-card">

                <span className={`mission-status ${intervention.statut}`}>
                    {statuts[intervention.statut]}
                </span>

                <h2>Informations</h2>

                <p>Description : {intervention.description}</p>
                <p>Site : {intervention.siteId?.nom}</p>
                <p>Adresse : {intervention.siteId?.adresse}</p>
                <p>Secteur : {intervention.secteurId?.libelle}</p>

                {/* Démarrer l'intervention */}
                {intervention.statut === "affectee" && (

                    <button
                        type="button"
                        className="mission-button"
                        disabled={loading}
                        onClick={() => handleStatut("en_cours")}
                    >
                        {loading
                            ? "Démarrage..."
                            : "Démarrer l'intervention"}
                    </button>

                )}

                {/* Terminer l'intervention */}
                {intervention.statut === "en_cours" && (

                    confirmClose ? (

                        <div className="mission-confirm">

                            <h3>Clôturer cette intervention ?</h3>

                            <p>
                                Après clôture, vous ne pourrez plus
                                modifier le statut ni ajouter de notes.
                            </p>

                            <div className="mission-confirm-actions">

                                <button
                                    type="button"
                                    className="mission-cancel"
                                    disabled={loading}
                                    onClick={() => setConfirmClose(false)}
                                >
                                    Annuler
                                </button>

                                <button
                                    type="button"
                                    className="mission-button finish"
                                    disabled={loading}
                                    onClick={() => handleStatut("terminee")}
                                >
                                    {loading
                                        ? "Clôture..."
                                        : "Confirmer la clôture"}
                                </button>

                            </div>

                        </div>

                    ) : (

                        <button
                            type="button"
                            className="mission-button finish"
                            disabled={loading}
                            onClick={() => setConfirmClose(true)}
                        >
                            Terminer l'intervention
                        </button>

                    )

                )}

                {/* Date de clôture */}
                {intervention.statut === "terminee" &&
                    intervention.dateCloture && (

                    <p>
                        Clôturée le : {
                            new Date(intervention.dateCloture)
                                .toLocaleString("fr-FR")
                        }
                    </p>

                )}

            </section>

            {/* Localisation */}
            <section className="mission-card">

                <h2>Localisation</h2>

                <SiteMap
                    coordinates={intervention.localisation?.coordinates}
                />

            </section>

            {/* Notes */}
            <section className="mission-card">

                <h2>Notes</h2>

                {intervention.notes.length === 0 && (
                    <p>Aucune note pour le moment.</p>
                )}

                {intervention.notes.map(note => (

                    <div className="mission-note" key={note._id}>

                        <strong>{note.auteurId?.name}</strong>

                        <p>{note.texte}</p>

                        <small>
                            {new Date(note.date).toLocaleString("fr-FR")}
                        </small>

                    </div>

                ))}

                {["affectee", "en_cours"].includes(intervention.statut) && (

                    <form
                        className="mission-note-form"
                        onSubmit={handleNote}
                    >

                        <textarea
                            value={texte}
                            onChange={e => setTexte(e.target.value)}
                            placeholder="Ajouter une note..."
                            maxLength={1000}
                            disabled={loading}
                            required
                        />

                        <small>{texte.length}/1000 caractères</small>

                        <button
                            type="submit"
                            className="mission-button"
                            disabled={loading || !texte.trim()}
                        >
                            Ajouter la note
                        </button>

                    </form>

                )}

            </section>

            {/* Historique */}
            <section className="mission-card">

                <h2>Historique des statuts</h2>

                {intervention.historique.map(item => (

                    <div className="mission-history" key={item._id}>

                        <strong>{statuts[item.statut]}</strong>

                        <p>{item.auteurId?.name}</p>

                        <small>
                            {new Date(item.date).toLocaleString("fr-FR")}
                        </small>

                    </div>

                ))}

            </section>

        </div>
    );
}