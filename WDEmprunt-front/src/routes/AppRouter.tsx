// src/routes/AppRouter.tsx
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";

const RemboursementPage = lazy(
  () => import("../features/remboursement/pages/RemboursementPage"),
);
const PretPage = lazy(() => import("../features/pret/pages/PretPage"));
const PlacementPage = lazy(
  () => import("../features/placement/pages/PlacementPage"),
);

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Redirection par défaut vers l'onglet 1 */}
          <Route index element={<Navigate to="/remboursement" replace />} />

          <Route
            path="remboursement"
            element={
              <Suspense
                fallback={
                  <div className="p-8 text-slate-500">
                    Chargement du simulateur...
                  </div>
                }
              >
                <RemboursementPage />
              </Suspense>
            }
          />
          <Route
            path="pret"
            element={
              <Suspense
                fallback={
                  <div className="p-8 text-slate-500">
                    Chargement du simulateur...
                  </div>
                }
              >
                <PretPage />
              </Suspense>
            }
          />
          <Route
            path="placement"
            element={
              <Suspense
                fallback={
                  <div className="p-8 text-slate-500">
                    Chargement du simulateur...
                  </div>
                }
              >
                <PlacementPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
