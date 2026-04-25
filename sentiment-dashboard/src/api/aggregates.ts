// src/api/aggregates.ts

import { apiGet } from "./client";
import type {
  SentimentAggregateLatest,
  SentimentAggregatePoint,
} from "../types";

export async function fetchLatestAggregates(): Promise<
  SentimentAggregateLatest[]
> {
  return apiGet<SentimentAggregateLatest[]>("/aggregates/latest");
}

export async function fetchHistoricalAggregates(
  sectorId: number
): Promise<SentimentAggregatePoint[]> {
  return apiGet<SentimentAggregatePoint[]>(
    `/aggregates/historical/${sectorId}`
  );
}
