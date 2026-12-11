'use client'

import { useState } from "react";

export default function Login() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch("http://localhost:3000/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    name,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Identifiants incorrects");
                return;
            }

            window.location.href = "/dashboard";

        } catch {
            setError("Impossible de contacter le serveur");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>Connexion</h1>

            <label htmlFor="name">Nom</label>
            <input
                id="name"
                type="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <label htmlFor="password">Mot de passe</label>
            <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            {error && <p>{error}</p>}

            <button type="submit">
                Se connecter
            </button>
        </form>
    );
}
