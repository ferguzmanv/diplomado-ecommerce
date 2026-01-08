import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1 className="header-title">Mi Tienda</h1>

      <nav className="header-nav">
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Contacto</a>
      </nav>
    </header>
  );
}

export default Header;
