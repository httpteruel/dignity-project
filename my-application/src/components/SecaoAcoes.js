import React from 'react';
import Card from './Card';
import './Secao.css';
import card from '../assets/card.jpg'; // Importe a imagem 'car.jpg' aqui

function SecaoAcoes() {
  return (
    <section id="secaoAcoes" className="secao">
      <h2>Ações e Projetos</h2>
      <div className="cards-container">
        {/* Card para o Projeto 1 */}
        <Card
          imagem={card} // Use a imagem importada aqui
          titulo="Projeto 1: Lorem Ipsum"
          texto="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />
        {/* Card para o Projeto 2 */}
        <Card
          imagem={card} // Placeholder inicial, você pode substituir por outra imagem
          titulo="Projeto 2: Dolor Sit Amet"
          texto="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />
      </div>
    </section>
  );
}

export default SecaoAcoes;