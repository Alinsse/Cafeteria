import React from 'react';
import Hero from '../../components/Hero/Hero';
import Produtos from '../../components/Produtos/Produtos';
import Servicos from '../../components/Servicos/Servicos';

function HomePage() {
  return (
    <>
      <Hero />
      <Produtos />
      <Servicos />
    </>
  );
}

export default HomePage;
