import React from 'react';
import './Secao.css';

function SecaoContato() {
  return (
    <section id="secaoContato" className="secao">
      <h2>Entre em Contato</h2>
      <div className="contato-container">
        <p>
          Email do Campus: <a href="mailto:paranavai@ifpr.edu.br">paranavai@ifpr.edu.br</a>
        </p>
        <p>
          Telefone da Professor(a) Responsável: <a href="tel:+5544999999999">(44) 99999-9999</a>
        </p>
      </div>
    </section>
  );
}

export default SecaoContato;