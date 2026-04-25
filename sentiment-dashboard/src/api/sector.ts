import { apiGet } from "./client";
import type { Sector } from "../types";

export async function fetchSectors(): Promise<Sector[]> {
  return apiGet<Sector[]>("/sectors");
}
