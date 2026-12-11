import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    MapPin,
    ClipboardList,
    Clock,
    CheckCircle,
    Activity,
    CirclePlus
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import { getSites } from "../../api/siteApi";
import { getInterventions } from "../../api/interventionApi";
import "./ClientDashboard.css";

export default function ClientDashboard() {

    const { user } = useAuth();

    const [sites, setSites] = useState([]);
    const [interventions, setInterventions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([getSites(), getInterventions()])
            .then(([sitesData, interventionsData]) => {
                setSites(sitesData);
                setInterventions(interventionsData);
            })
            .catch(() => setError("Erreur de chargement"))
            .finally(() => setLoading(false));
    }, []);

    const enAttente = interventions.filter(
        i => i.statut === "a_prendre_en_charge"
    ).length;

    const enCours = interventions.filter(
        i => i.statut === "en_cours"
    ).length;

    const terminees = interventions.filter(
        i => i.statut === "terminee"
    ).length;

    const affectees = interventions.filter(
        i => i.statut === "affectee"
    ).length;

    const stats = [
        {
            label: "Mes sites",
            value: sites.length,
            icon: MapPin,
            color: "#60a5fa"
        },
        {
            label: "Total interventions",
            value: interventions.length,
            icon: ClipboardList,
            color: "#818cf8"
        },
        {
            label: "En attente",
            value: enAttente,
            icon: Clock,
            color: "#fbbf24"
        },
        {
            label: "En cours",
            value: enCours,
            icon: Activity,
            color: "#38bdf8"
        },
        {
            label: "Terminées",
            value: terminees,
            icon: CheckCircle,
            color: "#4ade80"
        }
    ];

    const repartition = [
        { label: "En attente", value: enAttente, color: "#fbbf24" },
        { label: "Affectées", value: affectees, color: "#818cf8" },
        { label: "En cours", value: enCours, color: "#38bdf8" },
        { label: "Terminées", value: terminees, color: "#4ade80" }
    ];

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="client-dashboard">

            <div className="dashboard-heading">
                <div>
                    <h1>Bienvenue, {user.name}</h1>
                    <p>Suivez l'activité de vos sites et interventions.</p>
                </div>

                <Link
                    to="/client/signalement"
                    className="dashboard-button"
                >
                    <CirclePlus size={18} />
                    Nouveau signalement
                </Link>
            </div>

            <div className="dashboard-stats">

                {stats.map(stat => {
                    const Icon = stat.icon;

                    return (
                        <div className="dashboard-card" key={stat.label}>
                            <Icon size={25} color={stat.color} />
                            <span>{stat.label}</span>
                            <h2>{stat.value}</h2>
                        </div>
                    );
                })}

            </div>

            <div className="dashboard-grid">

                <section className="dashboard-card">

                    <h3>Répartition des interventions</h3>

                    {repartition.map(item => (
                        <div className="dashboard-progress" key={item.label}>

                            <div className="progress-label">
                                <span>{item.label}</span>
                                <strong>{item.value}</strong>
                            </div>

                            <div className="progress-track">
                                <div
                                    style={{
                                        background: item.color,
                                        width: interventions.length
                                            ? `${item.value / interventions.length * 100}%`
                                            : "0%"
                                    }}
                                />
                            </div>

                        </div>
                    ))}

                </section>

                <section className="dashboard-card">

                    <h3>Mes sites</h3>

                    {sites.length === 0 && <p>Aucun site</p>}

                    {sites.slice(0, 5).map(site => (
                        <div className="dashboard-list-item" key={site._id}>

                            <MapPin size={20} color="#60a5fa" />

                            <div>
                                <strong>{site.nom}</strong>
                                <p>{site.adresse}</p>
                            </div>

                        </div>
                    ))}

                    <Link to="/client/sites">
                        Voir tous mes sites →
                    </Link>

                </section>

            </div>

            <section className="dashboard-card">

                <h3>Interventions récentes</h3>

                {interventions.length === 0 && (
                    <p>Aucune intervention</p>
                )}

                {interventions.slice(0, 5).map(item => (
                    <div className="dashboard-list-item" key={item._id}>

                        <ClipboardList size={20} color="#60a5fa" />

                        <div>
                            <strong>{item.titre}</strong>
                            <p>{item.siteId?.nom}</p>
                        </div>

                        <Link to={`/client/interventions/${item._id}`}>
                            Voir détail →
                        </Link>

                    </div>
                ))}

            </section>

        </div>
    );
}