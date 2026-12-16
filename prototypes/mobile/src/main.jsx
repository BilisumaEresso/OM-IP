import React from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import { initializeDemoData } from "./data/initializeDemoData.js";
import { registerServiceWorker } from "./pwa/registerSW.js";
import "./styles/global.css";

initializeDemoData();
registerServiceWorker();

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
