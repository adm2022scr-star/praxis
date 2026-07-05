import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { ContentProvider } from "./content/ContentContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ContentProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </ContentProvider>
  </StrictMode>
);
