import { fetchData } from "./api";
import type { Category } from "../type/Category";

export function fetchCategories(): Promise<Category[]> {
  return fetchData<Category[]>("category");
}
