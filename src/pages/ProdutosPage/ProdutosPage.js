import React from 'react';
import './ProdutosPage.scss';

function ProdutosPage() {
  const produtosDetalhados = [
    {
      id: 1,
      emoji: '🍰',
      nome: 'Bolo de Chocolate',
      descricao: 'Nosso clássico bolo de chocolate com cobertura cremosa e recheio suculento. Perfeito para qualquer ocasião.',
      preco: 'R$ 45,00',
      ingredientes: 'Chocolate belga, ovos, farinha, manteiga, açúcar'
    },
    {
      id: 2,
      emoji: '🍓',
      nome: 'Bolo de Morango',
      descricao: 'Bolo fresco com morangos naturais e calda doce. Ideal para dias quentes e celebrações especiais.',
      preco: 'R$ 50,00',
      ingredientes: 'Morangos frescos, massa folhada, creme de leite, açúcar'
    },
    {
      id: 3,
      emoji: '🧁',
      nome: 'Cupcakes Variados',
      descricao: 'Cupcakes decorados à mão com diferentes sabores. Perfeitos para festas e eventos corporativos.',
      preco: 'R$ 5,00 (unidade)',
      ingredientes: 'Farinha, ovos, leite, cobertura de açúcar'
    },
    {
      id: 4,
      emoji: '🍪',
      nome: 'Biscoitos Artesanais',
      descricao: 'Biscoitos crocantes feitos diariamente. Diferentes variedades de sabor em cada lote.',
      preco: 'R$ 20,00 (dúzia)',
      ingredientes: 'Farinha integral, manteiga, mel, castanhas'
    },
    {
      id: 5,
      emoji: '🎂',
      nome: 'Bolo Personalizado',
      descricao: 'Crie seu próprio bolo! Escolha sabor, tamanho e decoração. Encomendas com 7 dias de antecedência.',
      preco: 'A partir de R$ 60,00',
      ingredientes: 'Customizável conforme preferência'
    },
    {
      id: 6,
      emoji: '🥐',
      nome: 'Croissants',
      descricao: 'Croissants crocantes de massa folhada. Feitos fresco todos os dias pela manhã.',
      preco: 'R$ 8,00 (unidade)',
      ingredientes: 'Massa folhada, manteiga francesa, sal'
    },
    {
      id: 7,
      emoji: '🍮',
      nome: 'Pudim de Leite Condensado',
      descricao: 'Pudim cremoso com calda de caramelo. Um clássico que todos adoram.',
      preco: 'R$ 18,00',
      ingredientes: 'Leite condensado, leite integral, ovos'
    },
    {
      id: 8,
      emoji: '🧁',
      nome: 'Brownie de Chocolate',
      descricao: 'Brownies fudgy com calda de chocolate quente. Uma delícia irresistível!',
      preco: 'R$ 12,00 (unidade)',
      ingredientes: 'Chocolate 70%, manteiga, ovos, farinha'
    }
  ];

  return (
    <div className="produtos-page">
      <header className="page-header">
        <h1>Todos os Nossos Produtos</h1>
        <p className="subtitle">Conheça em detalhes nossa deliciosa variedade</p>
      </header>

      <main className="produtos-container">
        <div className="produtos-list">
          {produtosDetalhados.map((produto) => (
            <div key={produto.id} className="produto-detalhado">
              <div className="produto-emoji">{produto.emoji}</div>
              <div className="produto-info">
                <h2>{produto.nome}</h2>
                <p className="descricao">{produto.descricao}</p>
                
                <div className="produto-details">
                  <div className="detail-item">
                    <strong>Ingredientes:</strong>
                    <p>{produto.ingredientes}</p>
                  </div>
                  <div className="detail-item">
                    <strong>Preço:</strong>
                    <p className="preco">{produto.preco}</p>
                  </div>
                </div>

                <button className="pedido-btn">
                  Faça seu Pedido
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default ProdutosPage;
