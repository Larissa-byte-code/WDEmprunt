// src/features/remboursement/api/remboursement.api.ts
import { apiClient } from "../../../api/axiosInstance";
import type {
  RemboursementRequest,
  RemboursementResponse,
} from "../types/remboursement.types";

export const calculerRemboursement = async (
  payload: RemboursementRequest,
): Promise<RemboursementResponse> => {
  const { data } = await apiClient.post<RemboursementResponse>(
    "/api/prets/remboursement",
    payload,
  );
  return data;
};
