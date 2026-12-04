import { fetchData } from "./api";
import type { Skill } from "../type/Skill";

export function fetchSkills(): Promise<Skill[]> {
  return fetchData<Skill[]>("skill");
}
