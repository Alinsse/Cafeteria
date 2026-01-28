import React from 'react';
import './Hero.scss';

function Hero() {
  const handleClick = () => {
    alert('Obrigado! Logo você será redirecionado para fazer seu pedido.');
  };

  return (
    <section id="inicio" className="hero">
      <h2>Bem-vindo à Nossa Confeitaria!</h2>
      <p>Sabor e qualidade em cada mordida</p>
      <button className="cta-button" onClick={handleClick}>
        Faça seu Pedido
      </button>
    </section>
  );
}

export default Hero;
