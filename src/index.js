import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import Decoration from "./components/Decoration/Decoration";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <div className="main-container">
      <Decoration />
      <App />
    </div>
  </React.StrictMode>
);
