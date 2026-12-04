import { fetchData } from "./api";
import type { Profil } from "../type/Profil";

export function fetchProfil(): Promise<Profil> {
  return fetchData<Profil>("profil");
}
