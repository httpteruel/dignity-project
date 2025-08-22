import React from 'react';
import { Link } from 'react-scroll';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <Link to="secaoDignidade" smooth={true} duration={500}>
          O que é?
        </Link>
        <Link to="secaoIFPR" smooth={true} duration={500}>
          IFPR
        </Link>
        <Link to="secaoAcoes" smooth={true} duration={500}>
          Ações
        </Link>
        <Link to="secaoRecursos" smooth={true} duration={500}>
          Recursos
        </Link>
        <Link to="secaoContato" smooth={true} duration={500}>
          Contato
        </Link>
      </nav>
    </header>
  );
}

export default Header;