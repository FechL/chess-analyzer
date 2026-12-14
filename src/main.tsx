import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AuthGate from "./components/AuthGate";
import { AUTH_ENABLED } from "./lib/features";
import "./styles.css";
import "./apple-glass.css";
import "./dark-theme.css";
import "./scrollbars.css";
import "./responsive.css";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {AUTH_ENABLED ? <AuthGate><App /></AuthGate> : <App />}
  </React.StrictMode>,
);
