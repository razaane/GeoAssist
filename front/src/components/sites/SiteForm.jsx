import { useState } from "react";
import SiteMap from "./SiteMap";
import { createSite, updateSite } from "../../api/siteApi";

export default function SiteForm({
    site,
    secteurs,
    onSuccess,
    onCancel
}) {
    const [nom, setNom] = useState(site?.nom || "");
    const [adresse, setAdresse] = useState(site?.adresse || "");

    const [secteurId, setSecteurId] = useState(
        site?.secteurId?._id || ""
    );

    const [coordinates, setCoordinates] = useState(
        site?.localisation?.coordinates || []
    );

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (coordinates.length !== 2) {
            setError("Sélectionnez un point sur la carte");
            return;
        }

        const data = {
            nom,
            adresse,
            secteurId,
            localisation: {
                type: "Point",
                coordinates
            }
        };

        setLoading(true);

        try {
            if (site) {
                const changes = { nom, adresse };

                if (secteurId !== site.secteurId._id) {
                    changes.secteurId = secteurId;
                }

                if (
                    JSON.stringify(coordinates) !==
                    JSON.stringify(site.localisation.coordinates)
                ) {
                    changes.localisation = data.localisation;
                }

                await updateSite(site._id, changes);
            } else {
                await createSite(data);
            }

            await onSuccess();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Une erreur est survenue"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className="site-form" onSubmit={handleSubmit}>
            <h2>
                {site ? "Modifier le site" : "Nouveau site"}
            </h2>

            {error && <p className="site-error">{error}</p>}

            <label>Nom du site</label>
            <input
                value={nom}
                onChange={e => setNom(e.target.value)}
                required
            />

            <label>Adresse</label>
            <input
                value={adresse}
                onChange={e => setAdresse(e.target.value)}
                required
            />

            <label>Secteur</label>
            <select
                value={secteurId}
                onChange={e => setSecteurId(e.target.value)}
                required
            >
                <option value="">Choisir un secteur</option>

                {site?.secteurId && !secteurs.some(
                    s => s._id === site.secteurId._id
                ) && (
                    <option value={site.secteurId._id}>
                        {site.secteurId.libelle} (inactif)
                    </option>
                )}

                {secteurs.map(secteur => (
                    <option
                        key={secteur._id}
                        value={secteur._id}
                    >
                        {secteur.libelle}
                    </option>
                ))}
            </select>

            <label>Localisation</label>
            <p>Cliquez sur la carte pour choisir un point.</p>

            <SiteMap
                coordinates={coordinates}
                onSelect={setCoordinates}
            />

            {coordinates.length === 2 && (
                <p>
                    Longitude : {coordinates[0].toFixed(6)}
                    {" | "}
                    Latitude : {coordinates[1].toFixed(6)}
                </p>
            )}

            <div className="site-actions">
                <button type="button" onClick={onCancel}>
                    Annuler
                </button>

                <button type="submit" disabled={loading}>
                    {loading ? "Enregistrement..." : "Enregistrer"}
                </button>
            </div>
        </form>
    );
}