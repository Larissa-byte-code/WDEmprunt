// src/features/placement/pages/PlacementPage.tsx
import { useState } from "react";
import { calculerRapportPlacement } from "../api/placement.api";
import type { PlacementRequest, PlacementResponse } from "../types/placement.types";
import type { FormattedApiError } from "../../../types/common.types";
import {
  EvolutionChart,
  RepartitionDonutChart,
} from "../../../components/ui/FinanceCharts";

export default function PlacementPage() {
  const [formData, setFormData] = useState<PlacementRequest>({
    capitalInitial: 10000,
    depotMensuel: 200,
    tauxPlacement: 3.5,
    nombreAnnees: 5,
    dateDepotInitial: "2026-12-01",
  });

  const [result, setResult] = useState<PlacementResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<FormattedApiError | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await calculerRapportPlacement(formData);
      setResult(data);
    } catch (err) {
      setError(err as FormattedApiError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Formulaire */}
      <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
        <h2 className="text-lg font-semibold mb-4">Paramètres du placement</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Capital initial (€)
            </label>
            <input
              type="number"
              value={formData.capitalInitial}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  capitalInitial: Number(e.target.value),
                })
              }
              className="w-full rounded-xl border-slate-300 border px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Versement mensuel (€)
            </label>
            <input
              type="number"
              value={formData.depotMensuel}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  depotMensuel: Number(e.target.value),
                })
              }
              className="w-full rounded-xl border-slate-300 border px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Rendement annuel (%)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.tauxPlacement}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tauxPlacement: Number(e.target.value),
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
              Date du premier dépôt
            </label>
            <input
              type="date"
              value={formData.dateDepotInitial}
              onChange={(e) =>
                setFormData({ ...formData, dateDepotInitial: e.target.value })
              }
              className="w-full rounded-xl border-slate-300 border px-3.5 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              <p className="font-semibold">{error.message}</p>
              <ul className="list-disc list-inside mt-1">
                {error.details.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition disabled:opacity-50"
          >
            {loading ? "Simulation en cours..." : "Simuler le placement"}
          </button>
        </form>
      </div>

      {/* Résultats */}
      <div className="lg:col-span-8 space-y-6">
        {result ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-sm text-slate-500">
                  Capital final acquis
                </span>
                <p className="text-2xl font-bold text-indigo-600 mt-1">
                  {result.capitalFinal.toLocaleString("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-sm text-slate-500">Intérêts générés</span>
                <p className="text-2xl font-bold text-[#E4B62D] mt-1">
                  {result.montantAcquis.toLocaleString("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-sm text-slate-500">
                  Total des versements
                </span>
                <p className="text-2xl font-bold text-[#CD5F4A] mt-1">
                  {result.totalVersements.toLocaleString("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </p>
              </div>
            </div>

            {/* Graphiques */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">
                  Évolution Capital & Intérêts cumulés
                </h3>
                <EvolutionChart
                  data={result.tableauPlacement}
                  xKey="echeance"
                  series1Key="interetsCumules"
                  series1Name="Intérêts cumulés (€)"
                  series2Key="capital"
                  series2Name="Capital placé (€)"
                />
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">
                  Part Versements / Intérêts acquis
                </h3>
                <RepartitionDonutChart
                  partInterets={result.partInterets}
                  labelInterets="Part Intérêts"
                  labelCapital="Part Capital versé"
                />
              </div>
            </div>

            {/* Tableau mensuel */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto max-h-96">
              <h3 className="text-base font-semibold mb-4">
                Détail du placement
              </h3>
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 border-b sticky top-0">
                  <tr>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Capital</th>
                    <th className="py-3 px-4">Versement</th>
                    <th className="py-3 px-4">Intérêts cumulés</th>
                    <th className="py-3 px-4">Capital acquis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {result.tableauPlacement.map((row) => (
                    <tr key={row.numero} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-medium">
                        {row.echeance}
                      </td>
                      <td className="py-2.5 px-4 text-[#CD5F4A]">
                        {row.capital.toFixed(2)} €
                      </td>
                      <td className="py-2.5 px-4">
                        {row.versement.toFixed(2)} €
                      </td>
                      <td className="py-2.5 px-4 text-[#E4B62D] font-medium">
                        {row.interetsCumules.toFixed(2)} €
                      </td>
                      <td className="py-2.5 px-4 font-semibold">
                        {row.capitalAcquis.toFixed(2)} €
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="bg-white p-12 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
            Configurez votre épargne à gauche pour visualiser la capitalisation.
          </div>
        )}
      </div>
    </div>
  );
}
