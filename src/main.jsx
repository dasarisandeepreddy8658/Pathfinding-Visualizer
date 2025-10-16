import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import * as serviceWorker from "./serviceWorker";
import "bootstrap/dist/css/bootstrap.css"; // Only keep the CSS import
// REMOVE: import "jquery";
// REMOVE: import "popper.js";
// REMOVE: import "bootstrap/js/dist/dropdown"; 
import PathfindingVisualizer from "./pathfindingVisualizer/pathfindingVisualizer";

// ... (Ensure your createRoot fix from before is here)

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);

root.render(
  <React.StrictMode>
    <PathfindingVisualizer />
  </React.StrictMode>
);

serviceWorker.unregister();