import React, { useState } from 'react';
import './OrderForm.scss';

function OrderForm({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: '',
    quantity: 1,
    specialRequests: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Aqui você poderia enviar os dados para um servidor
    console.log('Pedido enviado:', formData);
    
    // Fechar após 2 segundos
    setTimeout(() => {
      handleClose();
    }, 2000);
  };

  const handleClose = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      product: '',
      quantity: 1,
      specialRequests: ''
    });
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={handleClose}>×</button>
        
        {submitted ? (
          <div className="success-message">
            <h2>✨ Pedido Recebido!</h2>
            <p>Obrigado, {formData.name}! Em breve entraremos em contato.</p>
          </div>
        ) : (
          <>
            <h2>Faça seu Pedido 🧁</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nome *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Seu nome"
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
                  <label htmlFor="phone">Telefone *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="product">Produto *</label>
                  <select
                    id="product"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione um produto</option>
                    <option value="bolo">Bolo</option>
                    <option value="cupcake">Cupcake</option>
                    <option value="biscoito">Biscoito</option>
                    <option value="torta">Torta</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="quantity">Quantidade *</label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    min="1"
                    max="100"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests">Pedidos Especiais</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  placeholder="Alérgias, preferências, etc..."
                  rows="4"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Enviar Pedido
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default OrderForm;
