import { createRoot, hydrateRoot } from "react-dom/client";
import React from "react";
import App from "./App.jsx";
import "@malleeshkanna1/camera-js/camera.min.css";
import "highlight.js/styles/github-dark.css";
import "./demo.css";

const rootElement = document.getElementById("root");
const app = <App />;

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
