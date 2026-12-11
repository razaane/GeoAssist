import { Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Sidebar from "../components/Sidebar";
import "./Layout.css";

function TechnicienLayout() {

    const { user } = useAuth();

    return (
        <div className="workspace-layout">

            <Sidebar />

            <main className="workspace-main">

                <header className="workspace-header">

                    <div>
                        <h2>Espace technicien</h2>
                        <p>Gestion de vos missions terrain</p>
                    </div>

                    <div className="workspace-user">

                        <div className="workspace-user-info">
                            <strong>{user.name}</strong>
                            <span>Technicien</span>
                        </div>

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

export default TechnicienLayout;