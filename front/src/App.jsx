import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import ClientLayout from "./layouts/ClientLayout";
import TechnicienLayout from "./layouts/TechnicienLayout";
import Sites from "./pages/client/Sites";
import Signalement from "./pages/client/Signalement";
import Interventions from "./pages/client/Interventions";
import InterventionDetail from "./pages/client/InterventionDetail";
import ClientDashboard from "./pages/client/ClientDashboard";
import TechnicienDashboard from "./pages/technicien/TechnicienDashboard";
import InterventionsDisponibles from "./pages/technicien/InterventionsDisponibles";
import MesInterventions from "./pages/technicien/MesInterventions";
import MissionDetail from "./pages/technicien/MissionDetail";

function App() {
    return (
        <Routes>

            {/* Route publique */}
            <Route path="/login" element={<Login />} />

            {/* Espace client */}
            <Route element={<ProtectedRoute role="client" />}>

                <Route path="/client" element={<ClientLayout />}>

                    <Route index element={<ClientDashboard />} />

                    <Route path="sites" element={<Sites />} />

                    <Route path="signalement" element={<Signalement />} />

                    <Route path="interventions" element={<Interventions />} />

                    <Route path="interventions/:id" element={<InterventionDetail />} />

                    <Route path="*" element={<Navigate to="/client" replace />} />

                </Route>

            </Route>

            {/* Espace technicien */}
            <Route element={<ProtectedRoute role="technicien" />}>

                <Route path="/technicien" element={<TechnicienLayout />}>

                    <Route index element={<TechnicienDashboard />} />

                    <Route
                        path="disponibles"
                        element={<InterventionsDisponibles />}
                    />

                    <Route
                        path="interventions"
                        element={<MesInterventions />}
                    />

                    <Route
                        path="interventions/:id"
                        element={<MissionDetail />}
                    />

                </Route>

            </Route>

            {/* Route inconnue */}
            <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>
    );
}

export default App;