import React from 'react';
import './Servicos.scss';

function Servicos() {
  const servicos = [
    {
      id: 1,
      emoji: '📦',
      titulo: 'Encomendas',
      descricao: 'Encomende com antecedência para ocasiões especiais'
    },
    {
      id: 2,
      emoji: '🏠',
      titulo: 'Entrega',
      descricao: 'Entregamos nossos produtos em toda a região'
    },
    {
      id: 3,
      emoji: '🎉',
      titulo: 'Eventos',
      descricao: 'Confeitamos para festas, casamentos e eventos corporativos'
    }
  ];

  return (
    <section id="servicos" className="servicos">
      <h2>Nossos Serviços</h2>
      <div className="servicos-list">
        {servicos.map((servico) => (
          <div key={servico.id} className="servico-item">
            <h3>{servico.emoji} {servico.titulo}</h3>
            <p>{servico.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Servicos;
