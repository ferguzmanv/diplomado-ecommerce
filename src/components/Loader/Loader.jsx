import React from "react";
import LoadingGift from "../../assets/Images/gifs/cargando.gif";
import "./Loader.css";

export default function Loader({ text = "Cargando..." }) {
  return (
    <div className="loader">
      <img src={LoadingGift} alt="loading" />
      <p>{text}</p>
    </div>
  );
}