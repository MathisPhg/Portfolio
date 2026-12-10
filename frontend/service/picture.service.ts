import { fetchData } from "./api";
import type { Picture } from "../type/Picture";

export function fetchPictures(): Promise<Picture[]> {
  return fetchData<Picture[]>("picture");
}
