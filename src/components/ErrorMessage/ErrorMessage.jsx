import React from "react";
import "./ErrorMessage.css";

export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="error-message">
      <h2>Error</h2>
      <p>{message}</p>
    </div>
  );
}
