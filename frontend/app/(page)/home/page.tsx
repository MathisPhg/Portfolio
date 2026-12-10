'use client'

import { useFetchData } from "@/hooks/useFetchData";
import { fetchProfil } from "@/service/profil.service";
import type { Profil } from "@/type/Profil";

export default function Home() {

    const profil = useFetchData<Profil>(fetchProfil);


    if (!profil) {
        return <p>Chargement du profil...</p>;
    }

    return (
        <>
        <p>{profil.name}</p>
        <p>{profil.description}</p>
        </>
    )
}