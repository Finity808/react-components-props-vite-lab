// src/main.jsx
// [BOOT] Mount React <App /> into #root in index.html

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.jsx";
 // if you move App, update this path

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
