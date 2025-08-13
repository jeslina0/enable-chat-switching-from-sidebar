import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App"; // Make sure this matches the filename (App.js or App.jsx)
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
