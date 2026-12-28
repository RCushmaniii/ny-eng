import { preference } from "./features/home/drills";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { warm } from "./screens";
import "./styles/theme.css";
import "./styles/app.css";

const container = document.getElementById("root");
if (!container) throw new Error("Missing #root element");

import "./features/studio/studio.css";
import "./features/lesson/listening-focus.css";
import "./components/menu.css";
import "./styles/phone-fixes.css";
warm();
for (const key of ["quiet", "large", "calm"])
  document.documentElement.classList.toggle(key, preference(key));
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
