import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import imagen from '../../../assets/hero1.png';
import imagen2 from '../../../assets/hero2.png';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const [currentTheme, setCurrentTheme] = useState('blue');

  // 3 temas de color con patrones distintivos
  const themes = {
    blue: {
      name: 'Azul',
      primary: '#5A7ACD',
      secondary: '#40C4FF',
      titleColor: '#00E5FF',
      buttonBg: '#00E5FF',
      buttonBgSecondary: '#40C4FF',
      gradient: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 25%, #2E5BBA 50%, #1E3A8A 75%, #1E293B 100%)',
      shadow: 'rgba(0, 229, 255, 0.3)',
      circleColor: 'rgba(0, 229, 255, 0.3)',
      // Franjas diagonales más sutiles y transparentes
      stripeColor1: 'rgba(255, 255, 255, 0.03)',
      stripeColor2: 'rgba(135, 206, 250, 0.05)',
      stripeSize: '120px'
    },
    green: {
      name: 'Verde',
      primary: '#CBD99B',
      secondary: '#34d399',
      titleColor: '#FFC107',
      buttonBg: '#FFC107',
      buttonBgSecondary: '#FFC107',
      gradient: 'linear-gradient(135deg, #059669 0%, #10b981 25%, #34d399 50%, #6ee7b7 75%, #a7f3d0 100%)',
      shadow: 'rgba(4, 120, 87, 0.4)',
      circleColor: 'rgba(4, 120, 87, 0.35)',
      // Rayas verticales más espaciadas
      stripeColor1: 'rgba(255, 255, 255, 0.06)',
      stripeColor2: 'rgba(16, 185, 129, 0.15)',
      stripeSize: '80px'
    },
    orange: {
      name: 'Naranja',
      primary: '#FF9B51',
      secondary: '#fb923c',
      titleColor: '#25343F',
      buttonBg: '#25343F',
      buttonBgSecondary: '#334155',
      gradient: 'linear-gradient(135deg, #ea580c 0%, #f97316 25%, #fb923c 50%, #fdba74 75%, #fed7aa 100%)',
      shadow: 'rgba(30, 41, 59, 0.5)',
      circleColor: 'rgba(30, 41, 59, 0.4)',
      // Patrón de cuadrícula cruzada
      stripeColor1: 'rgba(255, 255, 255, 0.07)',
      stripeColor2: 'rgba(249, 115, 22, 0.1)',
      stripeSize: '100px'
    }
  };

  const theme = themes[currentTheme];

  const navigate = useNavigate();

  const ir_Catalogo = () => {
    navigate('/cat', { state: theme });
  };

  // Generar patrón de franjas según el tema
  const getStripePattern = () => {
    if (currentTheme === 'blue') {
      // Franjas diagonales más sutiles
      return `repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 40px,
        ${theme.stripeColor1} 40px,
        ${theme.stripeColor1} 80px,
        transparent 80px,
        transparent 120px,
        ${theme.stripeColor2} 120px,
        ${theme.stripeColor2} 160px
      )`;
    } else if (currentTheme === 'green') {
      // Líneas verticales
      return `repeating-linear-gradient(
        90deg,
        transparent,
        transparent 30px,
        ${theme.stripeColor1} 30px,
        ${theme.stripeColor1} 35px,
        transparent 35px,
        transparent 65px,
        ${theme.stripeColor2} 65px,
        ${theme.stripeColor2} 70px
      )`;
    } else {
      // Patrón de cuadrícula para naranja
      return `
        repeating-linear-gradient(
          0deg,
          transparent,
          transparent 48px,
          ${theme.stripeColor1} 48px,
          ${theme.stripeColor1} 52px
        ),
        repeating-linear-gradient(
          90deg,
          transparent,
          transparent 48px,
          ${theme.stripeColor2} 48px,
          ${theme.stripeColor2} 52px
        )
      `;
    }
  };

  // Tamaño del patrón de fondo
  const getBackgroundSize = () => {
    return 'auto';
  };

  // Posición del patrón de fondo
  const getBackgroundPosition = () => {
    return '0 0';
  };

  return (
    <>
      <style>
        {`
          @keyframes float {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(3deg);
            }
          }

          .hero-button {
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
          }

          .hero-button::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            transition: left 0.5s ease;
          }

          .hero-button:hover::before {
            left: 100%;
          }

          .hero-button:hover {
            transform: translateY(-2px);
          }

          .hero-button:active {
            transform: translateY(0px);
          }

          /* Patrón de franjas dinámico */
          .stripe-pattern {
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            opacity: 1;
            background-image: ${getStripePattern()};
            background-size: ${getBackgroundSize()};
            background-position: ${getBackgroundPosition()};
            transition: background-image 0.5s ease, opacity 0.5s ease, background-size 0.5s ease;
            pointer-events: none;
          }

          /* Círculos decorativos */
          .circle-decoration {
            position: absolute;
            border-radius: 50%;
            border: 3px solid ${theme.circleColor};
            transition: border-color 0.5s ease, opacity 0.5s ease;
          }

          .circle-1 {
            width: 300px;
            height: 300px;
            top: 10%;
            right: 15%;
            animation: pulse 4s ease-in-out infinite;
          }

          .circle-2 {
            width: 200px;
            height: 200px;
            bottom: 20%;
            left: 10%;
            animation: pulse 5s ease-in-out infinite 1s;
          }

          .circle-3 {
            width: 150px;
            height: 150px;
            top: 60%;
            right: 25%;
            animation: pulse 6s ease-in-out infinite 2s;
          }

          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.3;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.5;
            }
          }

          /* Responsive - Ocultar decoraciones en móviles */
          @media (max-width: 768px) {
            .circle-decoration,
            .decoration-shape {
              display: none !important;
            }
          }

          /* Ajustes responsive para el selector de temas */
          @media (max-width: 576px) {
            .theme-selector {
              top: 10px !important;
              right: 10px !important;
              padding: 6px !important;
              gap: 8px !important;
            }
            
            .theme-selector button {
              width: 35px !important;
              height: 35px !important;
            }
          }

          /* Ajustes para el contenido del hero en móviles */
          @media (max-width: 768px) {
            .hero-content {
              padding-left: 0 !important;
              text-align: center;
            }

            .hero-image-container {
              margin-top: 2rem;
              margin-bottom: 1rem;
            }
          }
        `}
      </style>

      {/* Selector de temas */}
      <div
        className="theme-selector"
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          display: 'flex',
          gap: '10px',
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '8px',
          borderRadius: '50px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
          backdropFilter: 'blur(10px)'
        }}
      >
        {Object.keys(themes).map((themeKey) => (
          <button
            key={themeKey}
            onClick={() => setCurrentTheme(themeKey)}
            title={themes[themeKey].name}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${themes[themeKey].primary}, ${themes[themeKey].secondary})`,
              border: currentTheme === themeKey ? '3px solid #1e293b' : '3px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: currentTheme === themeKey
                ? `0 4px 15px ${themes[themeKey].shadow}`
                : '0 2px 8px rgba(0, 0, 0, 0.1)',
              transform: currentTheme === themeKey ? 'scale(1.1)' : 'scale(1)'
            }}
            onMouseEnter={(e) => {
              if (currentTheme !== themeKey) {
                e.currentTarget.style.transform = 'scale(1.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentTheme !== themeKey) {
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <header
        style={{
          minHeight: '100vh',
          background: theme.gradient,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.5s ease'
        }}
        aria-label="Promoción principal: iPhone accesible"
      >
        {/* Patrón de franjas */}
        <div className="stripe-pattern" />

        {/* Figuras decorativas según tema */}
        {currentTheme === 'blue' && (
          <>
            {/* Círculos para tema azul */}
            <div className="circle-decoration circle-1" />
            <div className="circle-decoration circle-2" />
            <div className="circle-decoration circle-3" />
          </>
        )}

        {currentTheme === 'green' && (
          <>
            {/* Cuadrados/Rombos para tema verde */}
            <div
              className="decoration-shape"
              style={{
                position: 'absolute',
                width: '250px',
                height: '250px',
                top: '15%',
                right: '20%',
                border: `3px solid ${theme.circleColor}`,
                transform: 'rotate(45deg)',
                animation: 'pulse 4s ease-in-out infinite',
                transition: 'border-color 0.5s ease'
              }}
            />
            <div
              className="decoration-shape"
              style={{
                position: 'absolute',
                width: '180px',
                height: '180px',
                bottom: '25%',
                left: '15%',
                border: `3px solid ${theme.circleColor}`,
                transform: 'rotate(45deg)',
                animation: 'pulse 5s ease-in-out infinite 1s',
                transition: 'border-color 0.5s ease'
              }}
            />
            <div
              className="decoration-shape"
              style={{
                position: 'absolute',
                width: '120px',
                height: '120px',
                top: '55%',
                right: '30%',
                border: `3px solid ${theme.circleColor}`,
                transform: 'rotate(45deg)',
                animation: 'pulse 6s ease-in-out infinite 2s',
                transition: 'border-color 0.5s ease'
              }}
            />
          </>
        )}

        {currentTheme === 'orange' && (
          <>
            {/* Hexágonos para tema naranja */}
            <div
              className="decoration-shape"
              style={{
                position: 'absolute',
                width: '280px',
                height: '280px',
                top: '12%',
                right: '18%',
                border: `3px solid ${theme.circleColor}`,
                clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
                animation: 'pulse 4s ease-in-out infinite',
                transition: 'border-color 0.5s ease'
              }}
            />
            <div
              className="decoration-shape"
              style={{
                position: 'absolute',
                width: '200px',
                height: '200px',
                bottom: '22%',
                left: '12%',
                border: `3px solid ${theme.circleColor}`,
                clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
                animation: 'pulse 5s ease-in-out infinite 1s',
                transition: 'border-color 0.5s ease'
              }}
            />
            <div
              className="decoration-shape"
              style={{
                position: 'absolute',
                width: '140px',
                height: '140px',
                top: '58%',
                right: '28%',
                border: `3px solid ${theme.circleColor}`,
                clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
                animation: 'pulse 6s ease-in-out infinite 2s',
                transition: 'border-color 0.5s ease'
              }}
            />
          </>
        )}

        <Container fluid className="position-relative p-0 overflow-hidden" style={{ zIndex: 10 }}>
          <Row className="h-100 align-items-center justify-content-center px-3 px-md-5 py-5">

            {/* Texto del hero */}
            <Col xs={12} lg={6} className="order-2 order-lg-1 px-3 px-md-5">
              <div
                className="hero-content"
                style={{ color: 'white', paddingLeft: '40px' }}
              >
                <h1
                  style={{
                    fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                    fontWeight: 'bold',
                    marginBottom: '1.5rem',
                    lineHeight: '1.1',
                    textShadow: '0 4px 20px rgba(0,0,0,0.3)'
                  }}
                >
                  <span
                    style={{
                      color: theme.titleColor,
                      transition: 'color 0.5s ease'
                    }}
                  >
                    Equipamiento comercial
                  </span>
                  <br />
                  para hacer crecer tu negocio.
                </h1>

                <p
                  style={{
                    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                    opacity: 0.9,
                    marginBottom: '2rem',
                    lineHeight: '1.6'
                  }}
                >
                  Heladeras, freezers, cortadoras, balanzas y más. Atención personalizada y asesoramiento real
                  en La Plata y alrededores....!
                </p>

                {/* Botones */}
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
                  <a
                    href="https://wa.me/5492215582202?text=Hola,%20me%20interesa%20saber%20más%20sobre%20el%20iPhone"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-button btn"
                    style={{
                      padding: '15px 30px',
                      fontSize: 'clamp(1rem, 2vw, 1.1rem)',
                      fontWeight: 'bold',
                      background: `linear-gradient(45deg, ${theme.buttonBg}, ${theme.buttonBgSecondary})`,
                      border: 'none',
                      borderRadius: '50px',
                      color: 'white',
                      cursor: 'pointer',
                      boxShadow: `0 8px 25px ${theme.shadow}`,
                      display: 'inline-block',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      textAlign: 'center'
                    }}
                    aria-label="Abrir chat de WhatsApp para consultar sobre iPhone"
                  >
                    📱 consultar por WhatsApp
                  </a>

                  <button
                    onClick={ir_Catalogo}
                    className="hero-button btn"
                    style={{
                      padding: '15px 30px',
                      fontSize: 'clamp(1rem, 2vw, 1.1rem)',
                      fontWeight: 'bold',
                      background: 'rgba(255, 255, 255, 0.2)',
                      border: '2px solid white',
                      borderRadius: '50px',
                      color: 'white',
                      cursor: 'pointer',
                      boxShadow: '0 8px 25px rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all 0.3s ease',
                      textAlign: 'center'
                    }}
                    aria-label="Ver catálogo de productos"
                  >
                    🛍️ Ver Catálogo
                  </button>
                </div>
              </div>
            </Col>

            {/* Imagen del hero */}
            <Col xs={12} lg={6} className="order-1 order-lg-2 d-flex justify-content-center align-items-center mb-4 mb-lg-0">
              <div className="hero-image-container">
                <img
                  src={currentTheme === 'green' ? imagen2 : imagen}
                  alt="Imagen ilustrativa de iPhones disponibles"
                  style={{
                    animation: 'float 6s ease-in-out infinite',
                    maxWidth: '100%',
                    width: '100%',
                    height: 'auto',
                    filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3))'
                  }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </header>
    </>
  );
};

export default HeroSection;