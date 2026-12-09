import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import ClientLayout from "./layouts/ClientLayout";
import TechnicienLayout from "./layouts/TechnicienLayout";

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