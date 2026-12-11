"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
    const router = useRouter();

    async function handleLogout() {
        try {
            const response = await fetch("http://localhost:3000/auth/logout", {
                method: "POST",
                credentials: "include"
            });

            if (!response.ok) {
                throw new Error("Erreur lors de la déconnexion");
            }

            router.replace("/login");

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <button onClick={handleLogout}>
            Déconnexion
        </button>
    );
}