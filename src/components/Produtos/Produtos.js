import React from 'react';
import './Produtos.scss';

function Produtos() {
  const produtos = [
    {
      id: 1,
      emoji: '🍰',
      titulo: 'Bolos',
      descricao: 'Bolos deliciosos feitos com ingredientes premium'
    },
    {
      id: 2,
      emoji: '🧁',
      titulo: 'Cupcakes',
      descricao: 'Cupcakes decorados e saborosos'
    },
    {
      id: 3,
      emoji: '🍪',
      titulo: 'Biscoitos',
      descricao: 'Biscoitos artesanais crocantes'
    },
    {
      id: 4,
      emoji: '🎂',
      titulo: 'Bolos Personalizados',
      descricao: 'Bolos para ocasiões especiais'
    }
  ];

  return (
    <section id="produtos" className="produtos">
      <h2>Nossos Produtos</h2>
      <div className="produtos-grid">
        {produtos.map((produto) => (
          <div key={produto.id} className="produto-card">
            <div className="produto-emoji">{produto.emoji}</div>
            <h3>{produto.titulo}</h3>
            <p>{produto.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Produtos;
