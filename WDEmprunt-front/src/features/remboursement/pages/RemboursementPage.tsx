// src/features/remboursement/pages/RemboursementPage.tsx
import { useState } from "react";
import { calculerRemboursement } from "../api/remboursement.api";
import type {
  RemboursementRequest,
  RemboursementResponse,
} from "../types/remboursement.types";
import type { FormattedApiError } from "../../../types/common.types";

export default function RemboursementPage() {
  const [formData, setFormData] = useState<RemboursementRequest>({
    montantPret: 150000,
    tauxAnnuel: 5.0,
    nombreAnnees: 20,
    premiereEcheance: "2026-12-01",
  });

  const [result, setResult] = useState<RemboursementResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<FormattedApiError | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = await calculerRemboursement(formData);
      setResult(data);
    } catch (err) {
      setError(err as FormattedApiError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Colonne Gauche : Formulaire (4 cols) */}
      <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
        <h2 className="text-lg font-semibold mb-4">Paramètres du prêt</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Capital emprunté (€)
            </label>
            <input
              type="number"
              value={formData.montantPret}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  montantPret: Number(e.target.value),
                })
              }
              className="w-full rounded-xl border-slate-300 border px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Taux annuel (%)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tauxAnnuel}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tauxAnnuel: Number(e.target.value),
                  })
                }
                className="w-full rounded-xl border-slate-300 border px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Durée (années)
              </label>
              <input
                type="number"
                value={formData.nombreAnnees}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    nombreAnnees: Number(e.target.value),
                  })
                }
                className="w-full rounded-xl border-slate-300 border px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Première échéance
            </label>
            <input
              type="date"
              value={formData.premiereEcheance}
              onChange={(e) =>
                setFormData({ ...formData, premiereEcheance: e.target.value })
              }
              className="w-full rounded-xl border-slate-300 border px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              <p className="font-semibold">{error.message}</p>
              <ul className="list-disc list-inside mt-1">
                {error.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition disabled:opacity-50"
          >
            {loading ? "Calcul en cours..." : "Calculer la mensualité"}
          </button>
        </form>
      </div>

      {/* Colonne Droite : Résultats, Graphiques & Échéancier (8 cols) */}
      <div className="lg:col-span-8 space-y-6">
        {result ? (
          <>
            {/* Cartes KPI */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-sm text-slate-500">
                  Mensualité constante
                </span>
                <p className="text-2xl font-bold text-indigo-600 mt-1">
                  {result.mensualite.toLocaleString("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-sm text-slate-500">
                  Coût total des intérêts
                </span>
                <p className="text-2xl font-bold text-[#E4B62D] mt-1">
                  {result.coutPret.toLocaleString("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-sm text-slate-500">
                  Montant total remboursé
                </span>
                <p className="text-2xl font-bold text-[#CD5F4A] mt-1">
                  {result.montantTotal.toLocaleString("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </p>
              </div>
            </div>

            {/* Zone Graphiques & Tableau d'amortissement */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-base font-semibold mb-4">
                Échéancier annuel ({result.echeancierAnnuel.length} ans)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-600 border-b">
                    <tr>
                      <th className="py-3 px-4">Année</th>
                      <th className="py-3 px-4">Capital amorti</th>
                      <th className="py-3 px-4">Intérêts</th>
                      <th className="py-3 px-4">Reste dû</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {result.echeancierAnnuel.map((row) => (
                      <tr key={row.numero} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 font-medium">{row.annee}</td>
                        <td className="py-2.5 px-4 text-[#CD5F4A] font-medium">
                          {row.capital.toFixed(2)} €
                        </td>
                        <td className="py-2.5 px-4 text-[#E4B62D] font-medium">
                          {row.interets.toFixed(2)} €
                        </td>
                        <td className="py-2.5 px-4">
                          {row.resteDu.toFixed(2)} €
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white p-12 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
            Renseignez les paramètres à gauche et cliquez sur{" "}
            <strong>Calculer</strong> pour afficher la simulation.
          </div>
        )}
      </div>
    </div>
  );
}
