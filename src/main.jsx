import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Explainer from "./pages/Explainer.jsx";
import Demo from "./pages/Demo.jsx";
import Connections from "./pages/Connections.jsx";
import Knowledge from "./pages/Knowledge.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<Explainer />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/knowledge" element={<Knowledge />} />
          <Route path="/connections" element={<Connections />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
