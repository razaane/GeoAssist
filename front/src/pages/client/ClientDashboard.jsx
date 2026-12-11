import { useEffect, useState } from "react";

import {
    ClipboardList,
    CheckCircle,
    Clock,
    BarChart3,
    CalendarDays
} from "lucide-react";

import { getStatistiquesSecteurs } from "../../api/statistiqueApi";

import "./ClientDashboard.css";

export default function ClientDashboard() {

    const [statistiques, setStatistiques] = useState([]);

    const [dateDebut, setDateDebut] = useState("");
    const [dateFin, setDateFin] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadStatistiques(filtres = {}) {

        setLoading(true);
        setError("");

        try {

            const data = await getStatistiquesSecteurs(filtres);

            setStatistiques(data);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Impossible de charger les statistiques"
            );

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadStatistiques();
    }, []);

    function handleFilter(e) {

        e.preventDefault();

        const filtres = {};

        if (dateDebut) {
            filtres.dateDebut = dateDebut;
        }

        if (dateFin) {
            filtres.dateFin = dateFin;
        }

        loadStatistiques(filtres);
    }

    function handleReset() {

        setDateDebut("");
        setDateFin("");

        loadStatistiques();
    }

    const total = statistiques.reduce(
        (sum, item) => sum + item.total,
        0
    );

    const terminees = statistiques.reduce(
        (sum, item) => sum + item.terminees,
        0
    );

    const secteursAvecDelai = statistiques.filter(
        item => item.delaiMoyenMinutes !== null
    );

    const nombreTermineesAvecDelai = secteursAvecDelai.reduce(
        (sum, item) => sum + item.terminees,
        0
    );

    const sommeDelais = secteursAvecDelai.reduce(
        (sum, item) =>
            sum + item.delaiMoyenMinutes * item.terminees,
        0
    );

    const delaiMoyen = nombreTermineesAvecDelai > 0
        ? sommeDelais / nombreTermineesAvecDelai
        : null;

    const maxTotal = Math.max(
        1,
        ...statistiques.map(item => item.total)
    );

    return (
        <div className="stats-dashboard">

            <header className="stats-header">

                <div>
                    <h1>Tableau de bord</h1>
                    <p>
                        Suivez vos interventions et les performances
                        par secteur.
                    </p>
                </div>

                <BarChart3 size={32} />

            </header>

            <form
                className="stats-filter"
                onSubmit={handleFilter}
            >

                <div className="stats-filter-title">
                    <CalendarDays size={20} />
                    <strong>Période</strong>
                </div>

                <label>
                    Date de début

                    <input
                        type="date"
                        value={dateDebut}
                        max={dateFin || undefined}
                        onChange={e => setDateDebut(e.target.value)}
                    />
                </label>

                <label>
                    Date de fin

                    <input
                        type="date"
                        value={dateFin}
                        min={dateDebut || undefined}
                        onChange={e => setDateFin(e.target.value)}
                    />
                </label>

                <button
                    type="submit"
                    disabled={loading}
                >
                    Filtrer
                </button>

                <button
                    type="button"
                    className="stats-reset"
                    onClick={handleReset}
                    disabled={loading}
                >
                    Réinitialiser
                </button>

            </form>

            {error && (
                <p className="stats-error">{error}</p>
            )}

            {loading ? (

                <p>Chargement des statistiques...</p>

            ) : (

                <>

                    <div className="stats-kpis">

                        <article className="stats-kpi">

                            <ClipboardList
                                size={26}
                                color="#60a5fa"
                            />

                            <span>Total interventions</span>

                            <strong>{total}</strong>

                        </article>

                        <article className="stats-kpi">

                            <CheckCircle
                                size={26}
                                color="#4ade80"
                            />

                            <span>Interventions terminées</span>

                            <strong>{terminees}</strong>

                        </article>

                        <article className="stats-kpi">

                            <Clock
                                size={26}
                                color="#c084fc"
                            />

                            <span>Délai moyen de résolution</span>

                            <strong>
                                {delaiMoyen === null
                                    ? "—"
                                    : `${delaiMoyen.toFixed(1)} min`
                                }
                            </strong>

                        </article>

                    </div>

                    <section className="stats-panel">

                        <h2>Interventions par secteur</h2>

                        <div className="stats-legend">

                            <span>
                                <i className="legend-total" />
                                Total
                            </span>

                            <span>
                                <i className="legend-done" />
                                Terminées
                            </span>

                        </div>

                        {statistiques.length === 0 && (
                            <p>Aucune donnée pour cette période.</p>
                        )}

                        {statistiques.map(item => (

                            <div
                                className="stats-chart-row"
                                key={item.secteurId}
                            >

                                <strong>
                                    {item.secteur}

                                    {!item.actif && (
                                        <small> (Inactif)</small>
                                    )}
                                </strong>

                                <div className="stats-bar-row">

                                    <div className="stats-bar-track">

                                        <div
                                            className="stats-bar total"
                                            style={{
                                                width: `${item.total / maxTotal * 100}%`
                                            }}
                                        />

                                    </div>

                                    <span>{item.total}</span>

                                </div>

                                <div className="stats-bar-row">

                                    <div className="stats-bar-track">

                                        <div
                                            className="stats-bar done"
                                            style={{
                                                width: `${item.terminees / maxTotal * 100}%`
                                            }}
                                        />

                                    </div>

                                    <span>{item.terminees}</span>

                                </div>

                            </div>

                        ))}

                    </section>

                    <section className="stats-panel">

                        <h2>Performance par secteur</h2>

                        <div className="stats-table-wrapper">

                            <table className="stats-table">

                                <thead>
                                    <tr>
                                        <th>Secteur</th>
                                        <th>État</th>
                                        <th>Total</th>
                                        <th>Terminées</th>
                                        <th>Délai moyen</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {statistiques.map(item => (

                                        <tr key={item.secteurId}>

                                            <td>{item.secteur}</td>

                                            <td>
                                                <span className={
                                                    item.actif
                                                        ? "sector-active"
                                                        : "sector-inactive"
                                                }>
                                                    {item.actif
                                                        ? "Actif"
                                                        : "Inactif"}
                                                </span>
                                            </td>

                                            <td>{item.total}</td>

                                            <td>{item.terminees}</td>

                                            <td>
                                                {item.delaiMoyenMinutes === null
                                                    ? "—"
                                                    : `${item.delaiMoyenMinutes.toFixed(1)} min`
                                                }
                                            </td>

                                        </tr>

                                    ))}

                                    {statistiques.length === 0 && (
                                        <tr>
                                            <td colSpan={5}>
                                                Aucune statistique disponible.
                                            </td>
                                        </tr>
                                    )}

                                </tbody>

                            </table>

                        </div>

                    </section>

                </>

            )}

        </div>
    );
}