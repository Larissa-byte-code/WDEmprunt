export interface PlacementRequest {
  capitalInitial: number; // >= 0 (max 1 000 000 000)
  depotMensuel: number; // >= 0 (max 10 000 000)
  tauxPlacement: number; // 0 à 100
  nombreAnnees: number; // 1 à 50
  dateDepotInitial: string; // "YYYY-MM-DD"
}

export interface EcheancePlacement {
  numero: number;
  echeance: string;
  capital: number;
  versement: number;
  interets: number;
  interetsCumules: number;
  capitalAcquis: number;
}

export interface PlacementResponse {
  totalVersements: number;
  montantAcquis: number;
  capitalFinal: number;
  partInterets: number;
  tableauPlacement: EcheancePlacement[];
}
