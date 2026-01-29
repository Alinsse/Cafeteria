import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.scss';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // const toggleMenu = () => {
  //   setMenuOpen(!menuOpen);
  // };

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🧁 Doces & Sabores</h1>
          <p className="tagline">A melhor confeitaria da cidade</p>
        </div>
        
        {/* <button className="menu-toggle" onClick={toggleMenu} aria-label="Abrir menu">
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
        </button> */}

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <ul>
            <li><Link to="/" onClick={handleNavClick}>Início</Link></li>
            <li><Link to="/produtos" onClick={handleNavClick}>Produtos</Link></li>
            <li><a href="#servicos" onClick={handleNavClick}>Serviços</a></li>
            <li><a href="#contato" onClick={handleNavClick}>Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
