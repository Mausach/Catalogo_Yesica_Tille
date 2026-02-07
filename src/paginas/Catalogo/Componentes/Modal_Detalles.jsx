import React from 'react';
import { Modal } from 'react-bootstrap';
import { X, Check, MessageCircle } from 'lucide-react';

export const ProductModal = ({ show, onHide, producto, theme }) => {
  if (!producto) return null;

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/5492215582202?text=Hola,%20me%20interesa%20el%20${producto.nombre}`,
      '_blank'
    );
  };

  return (
    <>
      <style>
        {`
          .modal-backdrop.show {
            opacity: 0.8;
          }

          .modal-content-custom {
            border: none;
            border-radius: 25px;
            overflow: hidden;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            position: relative;
          }

          .modal-header-custom {
            background: linear-gradient(135deg, ${theme?.primary || '#5A7ACD'}, ${theme?.secondary || '#40C4FF'});
            border: none;
            padding: 2rem;
            position: relative;
            color: white;
          }

          .modal-header-gradient {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 150px;
            background: linear-gradient(135deg, 
              ${theme?.primary || '#5A7ACD'}15 0%, 
              ${theme?.secondary || '#40C4FF'}10 100%);
            opacity: 0.5;
            z-index: 0;
          }

          .modal-title-custom {
            font-size: 2rem;
            font-weight: bold;
            margin: 0;
            position: relative;
            z-index: 1;
          }

          .modal-close-button {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 2;
          }

          .modal-close-button:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: rotate(90deg);
          }

          .modal-body-custom {
            padding: 2.5rem;
            background: white;
            position: relative;
          }

          .modal-image-container {
            width: 100%;
            max-height: 400px;
            background: linear-gradient(135deg, 
              ${theme?.primary || '#5A7ACD'}08 0%, 
              ${theme?.secondary || '#40C4FF'}05 100%);
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            margin-bottom: 2rem;
            position: relative;
            overflow: hidden;
          }

          .modal-image-container::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, ${theme?.primary || '#5A7ACD'}15 0%, transparent 70%);
            opacity: 0.3;
          }

          .modal-product-image {
            max-width: 100%;
            max-height: 350px;
            width: auto;
            height: auto;
            object-fit: contain;
            position: relative;
            z-index: 1;
            filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.1));
          }

          .modal-section-title {
            font-size: 1.5rem;
            font-weight: bold;
            color: #333;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }

          .modal-section-title::before {
            content: '';
            width: 4px;
            height: 30px;
            background: linear-gradient(180deg, ${theme?.primary || '#5A7ACD'}, ${theme?.secondary || '#40C4FF'});
            border-radius: 2px;
          }

          .caracteristicas-list {
            list-style: none;
            padding: 0;
            margin: 0 0 2rem 0;
          }

          .caracteristica-item {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            padding: 1rem;
            margin-bottom: 0.75rem;
            background: linear-gradient(135deg, 
              ${theme?.primary || '#5A7ACD'}05 0%, 
              ${theme?.secondary || '#40C4FF'}03 100%);
            border-radius: 12px;
            border-left: 3px solid ${theme?.primary || '#5A7ACD'};
            transition: all 0.3s ease;
          }

          .caracteristica-item:hover {
            transform: translateX(5px);
            background: linear-gradient(135deg, 
              ${theme?.primary || '#5A7ACD'}08 0%, 
              ${theme?.secondary || '#40C4FF'}05 100%);
          }

          .caracteristica-icon {
            flex-shrink: 0;
            width: 28px;
            height: 28px;
            background: linear-gradient(135deg, ${theme?.primary || '#5A7ACD'}, ${theme?.secondary || '#40C4FF'});
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-top: 2px;
          }

          .caracteristica-text {
            flex: 1;
            font-size: 1rem;
            color: #555;
            line-height: 1.6;
          }

          .modal-contact-button {
            width: 100%;
            background: linear-gradient(45deg, ${theme?.buttonBg || '#00E5FF'}, ${theme?.buttonBgSecondary || '#40C4FF'});
            color: white;
            border: none;
            padding: 1.2rem 2rem;
            border-radius: 50px;
            font-weight: bold;
            font-size: 1.2rem;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 8px 25px ${theme?.shadow || 'rgba(0, 229, 255, 0.3)'};
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
          }

          .modal-contact-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 35px ${theme?.shadow || 'rgba(0, 229, 255, 0.4)'};
          }

          .modal-contact-button:active {
            transform: translateY(-1px);
          }

          /* Responsive */
          @media (max-width: 768px) {
            .modal-title-custom {
              font-size: 1.5rem;
            }

            .modal-body-custom {
              padding: 1.5rem;
            }

            .modal-image-container {
              max-height: 300px;
              padding: 1rem;
            }

            .modal-product-image {
              max-height: 250px;
            }

            .modal-section-title {
              font-size: 1.25rem;
            }

            .caracteristica-item {
              padding: 0.75rem;
            }

            .modal-contact-button {
              font-size: 1.1rem;
              padding: 1rem 1.5rem;
            }
          }
        `}
      </style>

      <Modal 
        show={show} 
        onHide={onHide} 
        size="lg" 
        centered
        backdrop="static"
      >
        <div className="modal-content-custom">
          {/* Header con gradiente */}
          <div className="modal-header-custom">
            <div className="modal-header-gradient" />
            <h2 className="modal-title-custom">{producto.nombre}</h2>
            <button className="modal-close-button" onClick={onHide}>
              <X color="white" size={24} />
            </button>
          </div>

          {/* Body */}
          <div className="modal-body-custom">
            {/* Imagen del producto */}
            <div className="modal-image-container">
              <img 
                src={producto.imagen} 
                alt={producto.nombre}
                className="modal-product-image"
              />
            </div>

            {/* Características */}
            {producto.caracteristicas && producto.caracteristicas.length > 0 && (
              <>
                <h3 className="modal-section-title">
                  Características
                </h3>
                <ul className="caracteristicas-list">
                  {producto.caracteristicas.map((caracteristica, index) => (
                    <li key={index} className="caracteristica-item">
                      <div className="caracteristica-icon">
                        <Check color="white" size={18} strokeWidth={3} />
                      </div>
                      <span className="caracteristica-text">{caracteristica}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {/* Botón de contacto */}
            <button 
              className="modal-contact-button"
              onClick={handleWhatsApp}
            >
              <MessageCircle size={24} />
              Contactar por WhatsApp
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};