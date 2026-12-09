import { useState } from "react";
import AuthContext from "./AuthContext";
import api from "../api/axios";

function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        const storeUser = sessionStorage.getItem("user");

        if (storeUser) {
            return JSON.parse(storeUser);
        } else {
            return null;
        }
    });

    const [token, setToken] = useState(
        sessionStorage.getItem("token")
    );

    async function login(email, motPass) {

        const response = await api.post("/auth/login", {
            email,
            motPass
        });

        const { token, user } = response.data;

        sessionStorage.setItem("token", token);
        sessionStorage.setItem("user", JSON.stringify(user));

        setToken(token);
        setUser(user);

        return user;
    }

    function logout() {

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        setToken(null);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{
            user,
            token,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;