import React from 'react';
import './Footer.scss';

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (platform) => {
    alert(`Conectar ao ${platform}`);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>Sobre Nós</h4>
          <p>Somos uma confeitaria artesanal com 10 anos de experiência em criar momentos doces.</p>
        </div>

        <div className="footer-section">
          <h4>Contato</h4>
          <p>📍 Rua dos Doces, 123 - Centro</p>
          <p>📞 (11) 9999-9999</p>
          <p>📧 contato@docesesabores.com.br</p>
        </div>

        <div className="footer-section">
          <h4>Horário de Funcionamento</h4>
          <p>Segunda a Sexta: 8h - 19h</p>
          <p>Sábado: 9h - 18h</p>
          <p>Domingo: Fechado</p>
        </div>

        <div className="footer-section">
          <h4>Redes Sociais</h4>
          <div className="social-links">
            <button onClick={() => handleSocialClick('Facebook')}>Facebook</button>
            <button onClick={() => handleSocialClick('Instagram')}>Instagram</button>
            <button onClick={() => handleSocialClick('WhatsApp')}>WhatsApp</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Doces & Sabores - Confeitaria. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
