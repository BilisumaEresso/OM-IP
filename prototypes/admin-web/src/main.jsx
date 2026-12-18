import React from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import { initializeDemoData } from "./data/initializeDemoData.js";
import "./styles/global.css";

initializeDemoData();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
