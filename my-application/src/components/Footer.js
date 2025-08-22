import React from 'react';
import './Footer.css'; // Vamos criar este arquivo de estilo

function Footer() {
  const anoAtual = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>
        © {anoAtual} Dignidade Menstrual - IFPR Campus Paranavaí. Todos os direitos reservados.
      </p>
    </footer>
  );
}

export default Footer;