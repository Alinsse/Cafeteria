import React, { useState } from 'react';
import './FormularioPage.scss';

function FormularioPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    produto: '',
    quantidade: '',
    data: '',
    observacoes: ''
  });

  const [enviado, setEnviado] = useState(false);

  const produtos = [
    'Bolo de Chocolate',
    'Bolo de Morango',
    'Cupcakes Variados',
    'Biscoitos Artesanais',
    'Bolo Personalizado',
    'Croissants',
    'Pudim de Leite Condensado',
    'Brownie de Chocolate'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulário enviado:', formData);
    setEnviado(true);
    
    setTimeout(() => {
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        produto: '',
        quantidade: '',
        data: '',
        observacoes: ''
      });
      setEnviado(false);
    }, 3000);
  };

  return (
    <div className="formulario-page">
      <header className="page-header">
        <h1>Fazer um Pedido</h1>
        <p className="subtitle">Preencha o formulário abaixo e entraremos em contato</p>
      </header>

      <main className="formulario-container">
        <div className="formulario-wrapper">
          {enviado && (
            <div className="sucesso-mensagem">
              <p>✅ Pedido enviado com sucesso! Entraremos em contato em breve.</p>
            </div>
          )}

          <form className="formulario" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nome">Nome Completo *</label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
                placeholder="Seu nome completo"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="seu@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="telefone">Telefone *</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  placeholder="(11) 9999-9999"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="produto">Produto *</label>
                <select
                  id="produto"
                  name="produto"
                  value={formData.produto}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecione um produto</option>
                  {produtos.map((prod, idx) => (
                    <option key={idx} value={prod}>
                      {prod}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="quantidade">Quantidade *</label>
                <input
                  type="number"
                  id="quantidade"
                  name="quantidade"
                  value={formData.quantidade}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="1"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="data">Data da Entrega *</label>
              <input
                type="date"
                id="data"
                name="data"
                value={formData.data}
                onChange={handleChange}
                required
              />
              <small>Pedidos precisam ser feitos com no mínimo 3 dias de antecedência</small>
            </div>

            <div className="form-group">
              <label htmlFor="observacoes">Observações Especiais</label>
              <textarea
                id="observacoes"
                name="observacoes"
                value={formData.observacoes}
                onChange={handleChange}
                placeholder="Alergias, preferências, decorações especiais, etc..."
                rows="5"
              />
            </div>

            <button type="submit" className="submit-btn">
              Enviar Pedido
            </button>
          </form>

          <div className="info-box">
            <h3>📞 Contato Direto</h3>
            <p>Prefere falar diretamente? Entre em contato conosco:</p>
            <p><strong>Telefone:</strong> (11) 9999-9999</p>
            <p><strong>Email:</strong> contato@docesesabores.com.br</p>
            <p><strong>Horário:</strong> Seg-Sex 8h-19h | Sábado 9h-18h</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default FormularioPage;
