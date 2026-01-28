import "./Header.css";
import { NavLink } from "react-router";

function Header() {
  return (
    <header className="header">
    <NavLink to="/" className="header-brand">
        <h1 className="header-title">NovaShop</h1>
      </NavLink>

      <nav className="header-nav">
      <NavLink to="/product-list" >ir al listado de productos </NavLink>
      <NavLink to="/product-detail" >ir al producto detalle </NavLink>
      </nav>

    
    </header>
  );
}

export default Header;
