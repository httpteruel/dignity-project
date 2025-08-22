import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import './Secao.css';

// Importe suas imagens da pasta assets com as extensões corretas
import imagem1 from '../assets/menstruacao_6.avif'; // Alterado para .avif
import imagem2 from '../assets/menstruacao_7.avif'; // Alterado para .avif
import imagem3 from '../assets/menstruacao_8.png'; // Mantenha a extensão original, se for jpg
import card from '../assets/card.jpg'; // Importe a imagem 'car.jpg' aqui


function SecaoDignidade() {
  return (
    <section id="secaoDignidade" className="secao">
      <h2>O que é Dignidade Menstrual?</h2>
      <p>
        A dignidade menstrual é um conceito fundamental para a saúde pública e os direitos humanos, que busca garantir que todas as pessoas que menstruam tenham acesso a condições e recursos básicos para gerir sua menstruação de forma digna e saudável. Isso inclui não apenas o acesso a produtos de higiene de qualidade (como absorventes, coletores menstruais e sabonetes), mas também a saneamento básico, água potável e, principalmente, informações claras e seguras sobre o ciclo menstrual.

        A falta de dignidade menstrual, também conhecida como pobreza menstrual, tem um impacto profundo e silencioso na vida de milhões de pessoas no Brasil. Ela afeta diretamente a saúde física, podendo levar a infecções e outras complicações, e a saúde mental, causando vergonha, ansiedade e baixa autoestima. Além disso, a pobreza menstrual é um obstáculo à educação e ao desenvolvimento social, pois muitas meninas e mulheres faltam às aulas ou ao trabalho por não terem recursos para gerir a menstruação, o que perpetua um ciclo de desigualdade.

        No Brasil, a luta pela dignidade menstrual tem ganhado força. Em 2021, foi sancionada a Lei nº 14.214, que criou o Programa de Proteção e Promoção da Saúde Menstrual. Essa lei prevê a distribuição gratuita de absorventes higiênicos para estudantes de baixa renda, pessoas em situação de rua, presidiárias e outras em condições de vulnerabilidade social. Essa legislação é um marco importante, mas ainda há um longo caminho a percorrer para que a dignidade menstrual seja uma realidade para todas as pessoas.

        A dignidade menstrual não é um luxo, é um direito humano. Assegurá-la é um passo essencial para combater a desigualdade de gênero e construir uma sociedade mais justa e equitativa.
      </p>

      <div className="carousel-container">
        <Carousel
          showArrows={false}           /* Remove as setas de navegação */
          showStatus={false}           /* Remove o status (ex: "1 de 3") */
          showThumbs={false}
          infiniteLoop={true}
          autoPlay={true}
          interval={5000}
          transitionTime={1000}
          stopOnHover={false}
        >
          {/* Conteúdo do carrossel com as imagens */}
          <div>
            <img src={card} alt="Imagem de um grupo de mulheres discutindo" />
          </div>
          <div>
            <img src={card} alt="Imagem com diferentes tipos de produtos para higiene menstrual" />
          </div>
          <div>
            <img src={card} alt="Imagem de uma pessoa em situação de rua" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}

export default SecaoDignidade;