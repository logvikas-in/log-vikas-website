
import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Training & Consulting", link: "/training" },
    { name: "Marketing Solutions", link: "/marketing" },
    { name: "Read & Grow", link: "/read-grow" },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">

        <Link to="/" className="site-brand" onClick={closeMenu}>
          <img
            src="/images/logo.png"
            alt="Log Vikas"
            className="site-logo"
          />
        </Link>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`site-nav ${menuOpen ? "menu-open" : ""}`}>
          <div className="site-nav-links">
            {menuItems.map((item) => (
              <Link
                key={item.link}
                to={item.link}
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>

         <Link
  to="/shopping"
  className="site-nav-cta shop-now-button"
  onClick={closeMenu}
>
  <img
  src="/images/shopping-logo.png"
  alt="LogVikas.in Shopping"
  className="shop-now-logo"
/>
  Shop Now 
</Link>
          <Link
            to="/lets-talk"
            className="site-nav-cta"
            onClick={closeMenu}
          >
            Let's Talk ↗
          </Link>
        </nav>

      </div>
    </header>
  );
}

export default Header;
