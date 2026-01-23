import React from "react";
import { useLocation } from "react-router-dom";

export default function ProductDetail() {
  const location = useLocation();

  const prd = location.state;

  if (!prd) {
    return <h1>No hay producto seleccionado</h1>;
  }

  return <h1>hola soy el detalle: {prd.title}</h1>;
}
