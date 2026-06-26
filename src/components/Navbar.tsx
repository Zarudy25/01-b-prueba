
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Mi Tienda
      </div>

      <ul className="nav-links">
        <li>
          <button>Perfil</button>
        </li>
        <li>
          <button>Carrito</button>
        </li>
        <li>
          <button>Catálogo</button>
        </li>
        <li>
          <button>Contactos</button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;