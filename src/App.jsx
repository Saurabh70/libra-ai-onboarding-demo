import { Outlet } from "react-router-dom";
import Nav from "./components/Nav.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border mt-24 py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-muted">
          <span>Libra AI · HR Onboarding · Demo</span>
          <span className="mono">All data simulated · no live integrations</span>
        </div>
      </footer>
    </div>
  );
}
