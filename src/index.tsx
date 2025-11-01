import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LogisticLanding } from "./screens/LogisticLanding";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <LogisticLanding />
  </StrictMode>,
);
