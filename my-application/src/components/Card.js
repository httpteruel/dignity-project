import React from 'react';
import './Card.css'; // Estilos específicos para o card

function Card({ imagem, titulo, texto }) {
  return (
    <div className="card">
      <img src={imagem} alt={titulo} className="card-image" />
      <div className="card-content">
        <h3>{titulo}</h3>
        <p>{texto}</p>
      </div>
    </div>
  );
}

export default Card;