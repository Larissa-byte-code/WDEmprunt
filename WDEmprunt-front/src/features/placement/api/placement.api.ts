// src/features/placement/api/placement.api.ts
import { apiClient } from "../../../api/axiosInstance";
import type { PlacementRequest, PlacementResponse } from "../types/placement.types";

export const calculerRapportPlacement = async (
  payload: PlacementRequest,
): Promise<PlacementResponse> => {
  const { data } = await apiClient.post<PlacementResponse>(
    "/api/placements/rapport",
    payload,
  );
  return data;
};
