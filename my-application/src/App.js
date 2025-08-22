import React from 'react';
import { Element } from 'react-scroll';
import Header from './components/Header';
import SecaoDignidade from './components/SecaoDignidade';
import SecaoIFPR from './components/SecaoIFPR';
import SecaoAcoes from './components/SecaoAcoes';
import SecaoRecursos from './components/SecaoRecursos';
import SecaoContato from './components/SecaoContato';
import Footer from './components/Footer'; // Importe o novo componente
import './App.css'; // Para estilos globais, se precisar

function App() {
  return (
    <div className="App">
      <Header />
      <Element name="secaoDignidade">
        <SecaoDignidade />
      </Element>
      <Element name="secaoIFPR">
        <SecaoIFPR />
      </Element>
      <Element name="secaoAcoes">
        <SecaoAcoes />
      </Element>
      <Element name="secaoRecursos">
        <SecaoRecursos />
      </Element>
      <Element name="secaoContato">
        <SecaoContato />
      </Element>
      <Footer /> {/* Adicione o rodapé aqui, no final */}
    </div>
  );
}

export default App;