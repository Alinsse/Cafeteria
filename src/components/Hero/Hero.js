import React, { useState } from 'react';
import OrderForm from '../OrderForm/OrderForm';
import './Hero.scss';

function Hero() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <section id="inicio" className="hero">
        <h2>Bem-vindo à Nossa Confeitaria!</h2>
        <p>Sabor e qualidade em cada mordida</p>
        <button 
          className="cta-button" 
          onClick={() => setIsFormOpen(true)}
        >
          Faça seu Pedido
        </button>
      </section>

      <OrderForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  );
}

export default Hero;
