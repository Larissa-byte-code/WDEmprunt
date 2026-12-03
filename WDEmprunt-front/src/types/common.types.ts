export interface EcheanceMensuelle {
  numero: number;
  echeance: string; // Format ISO YYYY-MM-DD
  remboursement: number;
  interets: number;
  capital: number;
  resteDu: number;
  interetsCumules: number;
}

export interface EcheanceAnnuelle {
  numero: number;
  annee: number;
  remboursement: number;
  interets: number;
  capital: number;
  resteDu: number;
  interetsCumules: number;
}

// Format RFC 7807 retourné par ASP.NET Core en cas de 400 Bad Request
export interface ApiValidationError {
  type: string;
  title: string;
  status: number;
  errors: Record<string, string[]>;
}

export interface FormattedApiError {
  message: string;
  details: string[];
  rawErrors?: Record<string, string[]>;
}