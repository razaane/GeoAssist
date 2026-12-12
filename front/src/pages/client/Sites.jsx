import { useEffect, useState } from "react";
import { getSites, getSecteurs } from "../../api/siteApi";
import SiteMap from "../../components/sites/SiteMap";
import SiteForm from "../../components/sites/SiteForm";
import "./Sites.css";

export default function Sites() {
    const [sites, setSites] = useState([]);
    const [secteurs, setSecteurs] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [selectedSite, setSelectedSite] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadData() {
        setLoading(true);
        setError("");

        try {
            const [sitesData, secteursData] = await Promise.all([
                getSites(),
                getSecteurs()
            ]);

            setSites(sitesData);
            setSecteurs(secteursData);
        } catch (error) {
            setError("Impossible de charger les données");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    function handleCreate() {
        setSelectedSite(null);
        setShowForm(true);
    }

    function handleEdit(site) {
        setSelectedSite(site);
        setShowForm(true);
    }

    function handleCancel() {
        setShowForm(false);
        setSelectedSite(null);
    }

    async function handleSuccess() {
        handleCancel();
        await loadData();
    }

    return (
        <div className="sites-page">
            <div className="sites-header">
                <div>
                    <h1>Mes sites</h1>
                    <p>Gérez vos sites et leurs localisations.</p>
                </div>

                {!showForm && (
                    <button onClick={handleCreate}>
                        + Nouveau site
                    </button>
                )}
            </div>

            {loading && <p>Chargement...</p>}
            {error && <p className="site-error">{error}</p>}

            {showForm ? (
                <SiteForm
                    key={selectedSite?._id || "new"}
                    site={selectedSite}
                    secteurs={secteurs}
                    onSuccess={handleSuccess}
                    onCancel={handleCancel}
                />
            ) : (
                <>
                    <div className="sites-map">
                        <SiteMap sites={sites} />
                    </div>

                    <div className="sites-list">
                        {!loading && sites.length === 0 && (
                            <p>Aucun site enregistré.</p>
                        )}

                        {sites.map(site => (
                            <article
                                className="site-card"
                                key={site._id}
                            >
                                <div>
                                    <h3>{site.nom}</h3>
                                    <p>{site.adresse}</p>
                                    <span>
                                        {site.secteurId?.libelle}
                                    </span>
                                </div>

                                <button onClick={() => handleEdit(site)}>
                                    Modifier
                                </button>
                            </article>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}