import { fetchData } from "./api";
import type { Message } from "../type/Message";

export function fetchMessages(): Promise<Message[]> {
  return fetchData<Message[]>("message");
}
