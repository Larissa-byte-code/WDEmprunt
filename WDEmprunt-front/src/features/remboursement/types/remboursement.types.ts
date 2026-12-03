import type { EcheanceMensuelle, EcheanceAnnuelle } from "../../../types/common.types";

export interface RemboursementRequest {
  montantPret: number; // > 0 (max 1 000 000 000)
  tauxAnnuel: number; // 0 à 100
  nombreAnnees: number; // 1 à 50
  premiereEcheance: string; // "YYYY-MM-DD"
}

export interface RemboursementResponse {
  mensualite: number;
  coutPret: number;
  montantTotal: number;
  partInterets: number;
  echeancierMensuel: EcheanceMensuelle[];
  echeancierAnnuel: EcheanceAnnuelle[];
}
