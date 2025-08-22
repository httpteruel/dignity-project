import React from 'react';
import './Secao.css';

function SecaoRecursos() {
  return (
    <section id="secaoRecursos" className="secao">
      <h2>Outros Recursos</h2>
      <div className="recursos-container">
        <div className="recurso-item">
          <h3>Legislação Vigente</h3>
          <ul>
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer">
                Link para o Projeto de Lei 1 (Lorem Ipsum)
              </a>
            </li>
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer">
                Link para o Projeto de Lei 2 (Dolor Sit Amet)
              </a>
            </li>
          </ul>
        </div>
        <div className="recurso-item">
          <h3>Secretaria de Saúde | Paranavaí</h3>
          <p>
            Telefone: <a href="tel:+55443421-2300">(44) 3421-2300</a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default SecaoRecursos;