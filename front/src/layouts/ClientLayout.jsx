import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "./Layout.css";

function ClientLayout() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <div className="workspace-layout">

            <aside className="workspace-sidebar">

                <div className="workspace-brand">
                    ◎ GeoAssist
                </div>

                <span className="workspace-label">
                    Espace client
                </span>

                <nav className="workspace-nav">

                    <NavLink to="/client" end>
                        Vue d'ensemble
                    </NavLink>

                    <NavLink to="/client/signalement">
                        Signaler un problème
                    </NavLink>

                    <NavLink to="/client/interventions">
                        Mes interventions
                    </NavLink>
                    <NavLink to="/client/sites">
                        Mes sites
                    </NavLink>

                </nav>

                <button
                    className="workspace-logout"
                    onClick={handleLogout}
                >
                    Déconnexion ↗
                </button>

            </aside>

            <main className="workspace-main">

                <header className="workspace-header">

                    <span>Espace client</span>

                    <div className="workspace-user">

                        <span>{user.name}</span>

                        <div className="workspace-avatar">
                            {user.name.charAt(0).toUpperCase()}
                        </div>

                    </div>

                </header>

                <div className="workspace-content">
                    <Outlet />
                </div>

            </main>

        </div>
    );
}

export default ClientLayout;