import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./App.css";
import ErrorBoundary from "./components/ErrorBoundary";

const rootElement = document.getElementById("root");

try {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ErrorBoundary>
    </React.StrictMode>
  );
} catch (error) {
  rootElement.innerHTML = `
    <div class="startup-error">
      <h1>Unable to start app</h1>
      <p>${error.message}</p>
    </div>
  `;
}
