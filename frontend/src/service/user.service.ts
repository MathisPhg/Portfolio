import { fetchData } from "./api";
import type { User } from "../type/User";

export function fetchUsers(): Promise<User[]> {
  return fetchData<User[]>("user");
}
