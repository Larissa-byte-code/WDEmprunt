import type {
  EcheanceMensuelle,
  EcheanceAnnuelle,
} from "../../../types/common.types";

export interface MontantEmpruntableRequest {
  mensualite: number; // > 0 (max 10 000 000)
  tauxAnnuel: number; // 0 à 100
  nombreAnnees: number; // 1 à 50
  premiereEcheance: string; // "YYYY-MM-DD"
}

export interface MontantEmpruntableResponse {
  montantEmpruntable: number;
  coutPret: number;
  montantTotal: number;
  partInterets: number;
  echeancierMensuel: EcheanceMensuelle[];
  echeancierAnnuel: EcheanceAnnuelle[];
}
