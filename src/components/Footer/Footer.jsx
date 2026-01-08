import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-text">
        © {new Date().getFullYear()} Mi Tienda — Todos los derechos reservados
      </p>

      <div className="footer-links">
        <a href="#">Términos</a>
        <a href="#">Privacidad</a>
        <a href="#">Contacto</a>
      </div>
    </footer>
  );
}

export default Footer;
