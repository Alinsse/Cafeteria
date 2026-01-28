import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Produtos from './components/Produtos/Produtos';
import Servicos from './components/Servicos/Servicos';
import Footer from './components/Footer/Footer';
import './App.scss';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Hero />
        <Produtos />
        <Servicos />
      </main>
      <Footer />
    </div>
  );
}

export default App;
