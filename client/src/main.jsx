import React from "react";
import ReactDOM from "react-dom/client";
// BrowserRouter: ครอบทั้งแอปเพื่อให้ใช้งาน React Router (Routes, useNavigate, useParams) ได้
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
