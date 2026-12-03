// src/features/pret/api/pret.api.ts
import { apiClient } from "../../../api/axiosInstance";
import type {
  MontantEmpruntableRequest,
  MontantEmpruntableResponse,
} from "../types/pret.types";

export const calculerMontantEmpruntable = async (
  payload: MontantEmpruntableRequest,
): Promise<MontantEmpruntableResponse> => {
  const { data } = await apiClient.post<MontantEmpruntableResponse>(
    "/api/prets/montant-empruntable",
    payload,
  );
  return data;
};
