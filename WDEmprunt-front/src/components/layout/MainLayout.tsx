// src/components/layout/MainLayout.tsx
import { NavLink, Outlet } from "react-router-dom";
import { Calculator, PiggyBank, Landmark } from "lucide-react";

const navItems = [
  {
    to: "/remboursement",
    label: "Calcul des remboursements",
    icon: Calculator,
  },
  { to: "/pret", label: "Capacité d'emprunt", icon: Landmark },
  { to: "/placement", label: "Rapport de placement", icon: PiggyBank },
];

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header moderne */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
                WD
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                WDEmprunt{" "}
                <span className="text-indigo-600 font-medium text-sm">
                  Simulateur
                </span>
              </span>
            </div>

            {/* Navigation Pill Tabs */}
            <nav className="flex space-x-1 bg-slate-100 p-1 rounded-xl">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? "bg-white text-indigo-600 shadow-sm"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};
