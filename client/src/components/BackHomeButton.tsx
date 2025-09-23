import React from "react";
import { useNavigate } from "react-router-dom";
import "./BackHomeButton.css";

export function BackHomeButton() {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className="back-home-btn"
      onClick={() => navigate("/")}
    >
      Retour à l'accueil
    </button>
  );
}
