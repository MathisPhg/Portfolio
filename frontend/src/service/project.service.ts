import { fetchData } from "./api";
import type { Project } from "../type/Project";

export function fetchProjects(): Promise<Project[]> {
  return fetchData<Project[]>("project");
}
