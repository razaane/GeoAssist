import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [motPass, setMotPass] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { login, user, token } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const user = await login(email, motPass);

            if (user.role === "client") {
                navigate("/client", { replace: true });
            } else if (user.role === "technicien") {
                navigate("/technicien", { replace: true });
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Impossible de se connecter."
            );
        } finally {
            setLoading(false);
        }
    }

    if (user && token) {
        return <Navigate to={`/${user.role}`} replace />;
    }

    return (
        <main className="login-page">

            <header className="auth-header">
                <div className="auth-brand">
                    <span className="brand-icon">◎</span>
                    GeoAssist
                </div>

                <span className="auth-header-label">
                    Plateforme d'intervention
                </span>
            </header>

            <div className="auth-grid">

                <section className="bento-intro bento-card">
                    <span className="bento-label">
                        GESTION TERRITORIALE
                    </span>

                    <h1>
                        Le terrain,<br />
                        <span>sous contrôle.</span>
                    </h1>

                    <p>
                        Localisez les incidents et coordonnez
                        vos interventions techniques.
                    </p>
                </section>

                <section className="bento-map bento-card">
                    <span className="bento-label">
                        GÉOLOCALISATION
                    </span>

                    <svg viewBox="0 0 480 220" aria-hidden="true">
                        <defs>
                            <pattern
                                id="map-grid"
                                width="30"
                                height="30"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M 30 0 L 0 0 0 30"
                                    fill="none"
                                    stroke="#26364e"
                                    strokeWidth="1"
                                />
                            </pattern>
                        </defs>

                        <rect
                            width="480"
                            height="220"
                            fill="url(#map-grid)"
                        />

                        <g
                            fill="none"
                            stroke="#344760"
                            strokeWidth="7"
                        >
                            <path d="M0 160 L130 70 L250 130 L480 40" />
                            <path d="M80 0 L130 70 L170 220" />
                            <path d="M280 0 L250 130 L390 220" />
                            <path d="M0 40 L130 70 L350 50 L480 110" />
                        </g>

                        <path
                            d="M75 108 L130 70 L250 130 L350 50"
                            stroke="#60a5fa"
                            strokeWidth="3"
                            strokeDasharray="7 7"
                            fill="none"
                        />

                        {[
                            [75, 108],
                            [130, 70],
                            [250, 130],
                            [350, 50]
                        ].map(([x, y], index) => (
                            <g key={index}>
                                <circle
                                    cx={x}
                                    cy={y}
                                    r="18"
                                    fill="#3b82f6"
                                    opacity="0.15"
                                />

                                <circle
                                    cx={x}
                                    cy={y}
                                    r="6"
                                    fill="#60a5fa"
                                    stroke="#dbeafe"
                                    strokeWidth="2"
                                />
                            </g>
                        ))}
                    </svg>
                </section>

                <section className="bento-feature bento-card">
                    <span className="feature-icon">◎</span>
                    <h3>Localiser</h3>
                    <p>Sites et secteurs</p>
                </section>

                <section className="bento-feature bento-card">
                    <span className="feature-icon">↗</span>
                    <h3>Intervenir</h3>
                    <p>Suivi technique</p>
                </section>

                <section className="bento-login bento-card">

                    <div className="login-container">

                        <span className="bento-label">
                            ESPACE PROFESSIONNEL
                        </span>

                        <h2>Connexion</h2>

                        <p className="login-description">
                            Accédez à votre espace de travail.
                        </p>

                        <form onSubmit={handleSubmit}>

                            {error && (
                                <p className="login-error" role="alert">
                                    {error}
                                </p>
                            )}

                            <div className="form-group">
                                <label htmlFor="email">
                                    Adresse e-mail
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="nom@exemple.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="motPass">
                                    Mot de passe
                                </label>

                                <div className="password-field">
                                    <input
                                        id="motPass"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Votre mot de passe"
                                        value={motPass}
                                        onChange={(e) => setMotPass(e.target.value)}
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "Masquer" : "Afficher"}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >
                                {loading ? "Connexion..." : "Se connecter"}
                                <span>→</span>
                            </button>

                        </form>

                        <div className="login-help">
                            Accès réservé aux utilisateurs autorisés.
                        </div>

                    </div>
                </section>

            </div>

            <footer className="auth-footer">
                <span>© 2026 GeoAssist</span>
                <span>Gestion des interventions techniques</span>
            </footer>

        </main>
    );
}

export default Login;