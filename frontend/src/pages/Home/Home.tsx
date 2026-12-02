import { useEffect, useState } from "react";
import {fetchData} from "../../service/api"
import type { Profil } from "../../type/Profil";


export default function Home() {

    const [profil, setProfil] = useState<Profil | null>(null);
    // const [skills, setSkills] = useState<Profil[] | null>(null);

    useEffect(() => {
        fetchData<Profil>("profil")
        .then(setProfil)
        .catch(console.error);
    }, []);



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