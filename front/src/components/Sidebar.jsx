import { NavLink, useNavigate } from "react-router-dom";
import {
    MapPin,
    LayoutDashboard,
    ClipboardList,
    CirclePlus,
    Radar,
    LogOut
} from "lucide-react";

import useAuth from "../hooks/useAuth";

const menus = {
    client: [
        {
            to: "/client",
            label: "Tableau de bord",
            icon: LayoutDashboard,
            end: true
        },
        {
            to: "/client/sites",
            label: "Mes sites",
            icon: MapPin
        },
        {
            to: "/client/signalement",
            label: "Signaler un problème",
            icon: CirclePlus
        },
        {
            to: "/client/interventions",
            label: "Mes interventions",
            icon: ClipboardList
        }
    ],

    technicien: [
        {
            to: "/technicien",
            label: "Vue d'ensemble",
            icon: LayoutDashboard,
            end: true
        },
        {
            to: "/technicien/disponibles",
            label: "Interventions disponibles",
            icon: Radar
        },
        {
            to: "/technicien/interventions",
            label: "Mes interventions",
            icon: ClipboardList
        }
    ]
};

function Sidebar() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const links = menus[user.role] || [];

    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <aside className="workspace-sidebar">

            <div className="workspace-brand">
                <div className="workspace-logo">
                    <MapPin size={23} />
                </div>

                <span>GeoAssist</span>
            </div>

            <span className="workspace-label">
                Espace {user.role}
            </span>

            <nav className="workspace-nav">

                {links.map(link => {

                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                        >
                            <Icon size={19} />
                            <span>{link.label}</span>
                        </NavLink>
                    );
                })}

            </nav>

            <button
                className="workspace-logout"
                onClick={handleLogout}
            >
                <LogOut size={19} />
                Déconnexion
            </button>

        </aside>
    );
}

export default Sidebar;