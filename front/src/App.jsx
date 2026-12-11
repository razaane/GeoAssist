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


function App() {
    return (
        <Routes>

            <Route element={<ProtectedRoute role="client" />}>

                <Route path="/client" element={<ClientLayout />}>
                    <Route
                        path="*"
                        element={<Navigate to="/login" replace />}
                    />

                    <Route index element={<ClientDashboard />} />

                    <Route
                        path="sites"
                        element={<Sites />}
                    />

                    <Route
                        path="signalement"
                        element={<Signalement />}
                    />

                    <Route
                        path="interventions"
                        element={<Interventions />}
                    />
                    <Route
                        path="interventions/:id"
                        element={<InterventionDetail />}
                    />

                </Route>

            </Route>

            <Route element={<ProtectedRoute role="technicien" />}>
                <Route path="/technicien" element={<TechnicienLayout />} />
            </Route>

            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />

        </Routes>
    );
}

export default App;