import "./Header.css";
import { NavLink } from "react-router";

function Header() {
  return (
    <header className="header">
      <h1 className="header-title">NovaShop</h1>

      <nav className="header-nav">
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Contacto</a>
      </nav>

        <NavLink to="/product-list" >ir al listado de productos </NavLink>
      <NavLink to="/product-detail" >ir al producto detalle </NavLink>

    </header>
  );
}

export default Header;
