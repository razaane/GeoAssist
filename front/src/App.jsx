import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import ClientLayout from "./layouts/ClientLayout";
import TechnicienLayout from "./layouts/TechnicienLayout";
import Sites from "./pages/client/Sites";

function App() {
    return (
        <Routes>

            <Route
                path="/"
                element={<Navigate to="/login" replace />}
            />

            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute role="client" />}>
                <Route path="/client" element={<ClientLayout />} />
                <Route path="sites" element={<Sites />} />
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