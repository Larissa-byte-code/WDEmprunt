import axios, { type AxiosError } from 'axios';
import type { ApiValidationError } from '../types/common.types.ts';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5294',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiValidationError>) => {
    if (error.response?.status === 400 && error.response.data?.errors) {
      // Extraction des messages de validation .NET (ex: errors.MontantPret)
      const validationMessages = Object.values(error.response.data.errors).flat();
      return Promise.reject({
        message: error.response.data.title || 'Erreur de validation',
        details: validationMessages,
        rawErrors: error.response.data.errors,
      });
    }

    return Promise.reject({
      message: 'Une erreur réseau ou serveur est survenue.',
      details: [error.message],
    });
  }
);