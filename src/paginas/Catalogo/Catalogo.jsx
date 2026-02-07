import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Navbar } from 'react-bootstrap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';


import img1 from '../../assets/exsibidora.jpeg';
import img2 from '../../assets/freezer.jpeg';
import img3 from '../../assets/batea_circular.jpeg';
import img4 from '../../assets/freidora.jpeg';
import img5 from '../../assets/Heladera_Mostrador doble.jpeg';
import img6 from '../../assets/valanza.jpeg';
import img7 from '../../assets/cortadora_fiambre.jpg';
import img8 from '../../assets/cosina.jpeg';
import { ProductModal } from './Componentes/Modal_Detalles';

export const Catalogo = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = location.state || {
    name: 'Azul',
    primary: '#5A7ACD',
    secondary: '#40C4FF',
    buttonBg: '#00E5FF',
    buttonBgSecondary: '#40C4FF',
    shadow: 'rgba(0, 229, 255, 0.3)'
  };

  // Estados para los carruseles
  const [carousel1Index, setCarousel1Index] = useState(0);
  const [carousel2Index, setCarousel2Index] = useState(0);
  
  // Estados para el modal
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Productos del primer carrusel
  const productosPremium = [
    { 
      id: 1, 
      nombre: 'Exhibidora vertical MT-12', 
      imagen: img1,
      caracteristicas: [
        ' CAPACIDAD (LTS.): 290',
        ' DIMENSIÓN EXTERNA (MM): 1625X680X645',
        ' PESO NETO/BRUTO (KG): 69/74'
      ]
    },
    { 
      id: 2, 
      nombre: 'Freezer Plano Inclinado 1355', 
      imagen: img2,
      caracteristicas: [
        ' MEDIDAS: FRENTE 108 CM / ALTURA 90 CM / FONDO 61 CM',
        ' RANGO TEMPERATURA: -12ºC A -20ºC',
        ' CAPACIDAD DE CONGELAMIENTO EN 24 HS: 314 LTS',
        ' CONDENSACIÓN: DINÁMICA',
        ' BALDES 10LTS: 14'
      ]
    },
    { 
      id: 3, 
      nombre: 'Exhibidora Batea Vidrio Curvo LAMPONIA BESTCOLD 2400', 
      imagen: img3,
      caracteristicas: [
        'ANCHO: 2400',
        'ALTO: 1350',
        'PROFUNDIDAD: 1000',
        'COMPRESOR: 3/4HP'
        
      ]
    },
    { 
      id: 4, 
      nombre: 'Freidora Electrica Automatica ROA 8 Litros', 
      imagen: img4,
      caracteristicas: [
        'Peso: 5 kg',
        'Altura: 42 cm',
        'Ancho: 22,5 cm',
        'Profundidad: 65 cm'
        
      ]
    },
  ];

  // Productos del segundo carrusel
  const productosAccesibles = [
    { 
      id: 7, 
      nombre: 'Heladera Exhibidora Vertical INELRO MT-980', 
      imagen: img5,
      caracteristicas: [
        'CAPACIDAD (LTS.): 980',
        'DIMENSIÓN EXTERNA (MM):1250X670X2040',
        'PESO NETO/BRUTO (KG):189/191'
       
      ]
    },
    { 
      id: 8, 
      nombre: 'Balanza Digital Cuora Max St', 
      imagen: img6,
      caracteristicas: [
        'CAPACIDAD: HASTA 31 KG, IDEAL PARA APLICACIONES EN COCINA,',
        'COMERCIO Y LABORATORIOS.',
        'FUNCIONES: INCLUYE FUNCIÓN DE TARA, CÁLCULO DE PESO NETO',
        'MEMORIA PARA 200 REGISTROS'
        
      ]
    },
    { 
      id: 9, 
      nombre: 'Cortadora De Fiambre Moretti Trecento Pro', 
      imagen: img7,
      caracteristicas: [
        'Cuchilla en acero inoxidable de 300 mm',
        'Motor de 250W',
        'Carcaza en aleación de aluminio & magnesio'
       
      ]
    },
    { 
      id: 10, 
      nombre: 'Cocina MORELLI CAPRI', 
      imagen: img8,
      caracteristicas: [
        'Puerta Acero de 55cm',
        'Alto: 87 cm',
        'Profundidaddel horno de 52 cm'
      ]
    },
  ];

  // Duplicar productos para efecto infinito
  const extendedPremium = [...productosPremium, ...productosPremium, ...productosPremium];
  const extendedAccesibles = [...productosAccesibles, ...productosAccesibles, ...productosAccesibles];

  // Función para avanzar en el carrusel 1
  const nextCarousel1 = () => {
    setCarousel1Index((prev) => prev + 1);
  };

  const prevCarousel1 = () => {
    setCarousel1Index((prev) => prev - 1);
  };

  // Función para avanzar en el carrusel 2
  const nextCarousel2 = () => {
    setCarousel2Index((prev) => prev + 1);
  };

  const prevCarousel2 = () => {
    setCarousel2Index((prev) => prev - 1);
  };

  // Reset infinito del carrusel 1
  useEffect(() => {
    if (carousel1Index >= productosPremium.length) {
      setTimeout(() => {
        setCarousel1Index(0);
      }, 500);
    } else if (carousel1Index < 0) {
      setTimeout(() => {
        setCarousel1Index(productosPremium.length - 1);
      }, 500);
    }
  }, [carousel1Index, productosPremium.length]);

  // Reset infinito del carrusel 2
  useEffect(() => {
    if (carousel2Index >= productosAccesibles.length) {
      setTimeout(() => {
        setCarousel2Index(0);
      }, 500);
    } else if (carousel2Index < 0) {
      setTimeout(() => {
        setCarousel2Index(productosAccesibles.length - 1);
      }, 500);
    }
  }, [carousel2Index, productosAccesibles.length]);

  const handleWhatsApp = (producto) => {
    window.open(
      `https://wa.me/5492215582202?text=Hola,%20me%20interesa%20el%20${producto}`,
      '_blank'
    );
  };

  const handleVerMas = (producto) => {
    setSelectedProduct(producto);
    setShowModal(true);
  };

  const volverInicio = () => {
    navigate('/');
  };

  return (
    <>
      <style>
        {`
          .carousel-wrapper {
            position: relative;
            padding: 2rem 0;
            margin: 0 auto;
            max-width: 100%;
          }

          .carousel-container {
            position: relative;
            overflow: visible;
            padding: 0 70px;
          }

          .carousel-track-container {
            overflow: hidden;
            width: 100%;
          }

          .carousel-track {
            display: flex;
            transition: transform 0.5s ease-in-out;
            gap: 1.5rem;
          }

          .carousel-button {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: ${theme.primary};
            border: none;
            border-radius: 50%;
            width: 60px;
            height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 100;
            box-shadow: 0 4px 15px ${theme.shadow};
            transition: all 0.3s ease;
          }

          .carousel-button:hover {
            background: ${theme.secondary};
            transform: translateY(-50%) scale(1.1);
          }

          .carousel-button.prev {
            left: 0;
          }

          .carousel-button.next {
            right: 0;
          }

          .product-card {
            flex: 0 0 calc(33.333% - 1rem);
            min-width: 300px;
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
          }

          .product-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
          }

          .product-image-container {
            width: 100%;
            height: 280px;
            background: #f5f5f5;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            padding: 1rem;
          }

          .product-image {
            max-width: 100%;
            max-height: 100%;
            width: auto;
            height: auto;
            object-fit: contain;
          }

          .product-content {
            padding: 1.5rem;
          }

          .product-title {
            font-size: 1.25rem;
            font-weight: bold;
            margin-bottom: 1rem;
            color: #333;
            min-height: 60px;
            display: flex;
            align-items: center;
          }

          .product-buttons {
            display: flex;
            gap: 0.75rem;
            flex-wrap: wrap;
          }

          .btn-product {
            flex: 1;
            min-width: 120px;
            padding: 0.75rem 1.5rem;
            border-radius: 50px;
            font-weight: bold;
            border: none;
            transition: all 0.3s ease;
            cursor: pointer;
          }

          .btn-primary-theme {
            background: linear-gradient(45deg, ${theme.buttonBg}, ${theme.buttonBgSecondary});
            color: white;
            box-shadow: 0 4px 15px ${theme.shadow};
          }

          .btn-primary-theme:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px ${theme.shadow};
          }

          .btn-outline-theme {
            background: transparent;
            border: 2px solid ${theme.primary};
            color: ${theme.primary};
          }

          .btn-outline-theme:hover {
            background: ${theme.primary};
            color: white;
            transform: translateY(-2px);
          }

          .section-title {
            font-size: clamp(2rem, 4vw, 2.5rem);
            font-weight: bold;
            margin-bottom: 2rem;
            color: #333;
            text-align: center;
          }

          .navbar-custom {
            background: linear-gradient(135deg, ${theme.primary}, ${theme.secondary}) !important;
            box-shadow: 0 4px 20px ${theme.shadow};
            padding: 1rem 2rem;
          }

          .btn-back {
            background: ${theme.buttonBg};
            color: white;
            border: none;
            padding: 0.75rem 2rem;
            border-radius: 50px;
            font-weight: bold;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px ${theme.shadow};
          }

          .btn-back:hover {
            background: ${theme.buttonBgSecondary};
            transform: translateY(-2px);
            box-shadow: 0 6px 20px ${theme.shadow};
          }

          /* Footer Styles */
          .footer-custom {
            background: linear-gradient(135deg, ${theme.primary}, ${theme.secondary}) !important;
            color: white;
            padding: 3rem 0 2rem;
            margin-top: 4rem;
          }

          .footer-title {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 1rem;
          }

          .footer-text {
            font-size: 1rem;
            line-height: 1.6;
            opacity: 0.9;
          }

          .footer-cta-button {
            background: ${theme.buttonBg};
            color: white;
            border: none;
            padding: 1rem 2.5rem;
            border-radius: 50px;
            font-weight: bold;
            font-size: 1.1rem;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            cursor: pointer;
            display: inline-block;
            text-decoration: none;
          }

          .footer-cta-button:hover {
            background: ${theme.buttonBgSecondary};
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
            color: white;
          }

          .social-links {
            display: flex;
            gap: 1.5rem;
            margin-top: 1rem;
          }

          .social-icon {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            cursor: pointer;
          }

          .social-icon:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-3px);
          }

          .footer-copyright {
            text-align: center;
            margin-top: 2rem;
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.2);
            opacity: 0.8;
          }

          /* Responsive */
          @media (max-width: 992px) {
            .product-card {
              flex: 0 0 calc(50% - 1rem);
              min-width: 280px;
            }

            .carousel-container {
              padding: 0 60px;
            }
          }

          @media (max-width: 768px) {
            .product-card {
              flex: 0 0 100%;
              min-width: 250px;
            }

            .carousel-button {
              width: 50px;
              height: 50px;
            }

            .carousel-container {
              padding: 0 55px;
            }

            .product-buttons {
              flex-direction: column;
            }

            .btn-product {
              width: 100%;
            }

            .navbar-custom {
              padding: 1rem;
            }

            .navbar-custom .container {
              flex-direction: column;
              gap: 1rem;
            }

            .btn-back {
              width: 100%;
              text-align: center;
            }

            .footer-custom .row > div {
              margin-bottom: 2rem;
              text-align: center;
            }

            .social-links {
              justify-content: center;
            }

            .product-image-container {
              height: 250px;
            }
          }

          @media (max-width: 576px) {
            .carousel-button {
              width: 45px;
              height: 45px;
            }

            .carousel-container {
              padding: 0 50px;
            }
          }
        `}
      </style>

      {/* Navbar */}
      <Navbar className="navbar-custom" sticky="top">
        <Container>
          <Navbar.Brand style={{ color: 'white', fontWeight: 'bold', fontSize: '1.5rem' }}>
            📱 Catálogo de equipos para tu negocio
          </Navbar.Brand>
          <button className="btn-back" onClick={volverInicio}>
            ← Volver al Inicio
          </button>
        </Container>
      </Navbar>

      {/* Contenido principal */}
      <Container fluid style={{  minHeight: '100vh', paddingTop: '3rem' }}>
        
        {/* Primer Carrusel - iPhones Premium */}
        <Container style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">Equipos de la mas alta calidad</h2>
          
          <div className="carousel-wrapper">
            <div className="carousel-container">
              <button className="carousel-button prev" onClick={prevCarousel1}>
                <ChevronLeft color="white" size={28} />
              </button>

              <div className="carousel-track-container">
                <div 
                  className="carousel-track"
                  style={{ 
                    transform: `translateX(calc(-${carousel1Index * 100}% - ${carousel1Index * 1.5}rem))`,
                    transition: carousel1Index === productosPremium.length || carousel1Index === -1 ? 'none' : 'transform 0.5s ease-in-out'
                  }}
                >
                  {extendedPremium.map((producto, index) => (
                    <div key={`premium-${index}`} className="product-card">
                      <div className="product-image-container">
                        <img 
                          src={producto.imagen} 
                          alt={producto.nombre}
                          className="product-image"
                        />
                      </div>
                      <div className="product-content">
                        <h3 className="product-title">{producto.nombre}</h3>
                        <div className="product-buttons">
                          <button 
                            className="btn-product btn-primary-theme"
                            onClick={() => handleVerMas(producto)}
                          >
                            Ver más
                          </button>
                          <button 
                            className="btn-product btn-outline-theme"
                            onClick={() => handleWhatsApp(producto.nombre)}
                          >
                            Consultar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="carousel-button next" onClick={nextCarousel1}>
                <ChevronRight color="white" size={28} />
              </button>
            </div>
          </div>
        </Container>

        {/* Segundo Carrusel - iPhones Accesibles */}
        <Container style={{ marginBottom: '2rem' }}>
          <h2 className="section-title">Planes de pagos totalmente accesibles para cualquiera!</h2>
          
          <div className="carousel-wrapper">
            <div className="carousel-container">
              <button className="carousel-button prev" onClick={prevCarousel2}>
                <ChevronLeft color="white" size={28} />
              </button>

              <div className="carousel-track-container">
                <div 
                  className="carousel-track"
                  style={{ 
                    transform: `translateX(calc(-${carousel2Index * 100}% - ${carousel2Index * 1.5}rem))`,
                    transition: carousel2Index === productosAccesibles.length || carousel2Index === -1 ? 'none' : 'transform 0.5s ease-in-out'
                  }}
                >
                  {extendedAccesibles.map((producto, index) => (
                    <div key={`accesible-${index}`} className="product-card">
                      <div className="product-image-container">
                        <img 
                          src={producto.imagen} 
                          alt={producto.nombre}
                          className="product-image"
                        />
                      </div>
                      <div className="product-content">
                        <h3 className="product-title">{producto.nombre}</h3>
                        <div className="product-buttons">
                          <button 
                            className="btn-product btn-primary-theme"
                            onClick={() => handleVerMas(producto)}
                          >
                            Ver más
                          </button>
                          <button 
                            className="btn-product btn-outline-theme"
                            onClick={() => handleWhatsApp(producto.nombre)}
                          >
                            Consultar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="carousel-button next" onClick={nextCarousel2}>
                <ChevronRight color="white" size={28} />
              </button>
            </div>
          </div>
        </Container>
      </Container>

      {/* Footer */}
      <footer className="footer-custom">
        <Container>
          <Row>
            {/* Columna 1 - Texto informativo */}
            <Col lg={4} md={12} className="mb-4 mb-lg-0">
              <h3 className="footer-title">Equipa tu comercio</h3>
              <p className="footer-text">
                ¿Sos de La plata y queres mejorar tu comercio?
                Encontra aqui el equipo que necesitas. Ofrecemos lo mejor 
                con garantía y soporte. ¡Con los mejores planes de pagos!
              </p>
            </Col>

            {/* Columna 2 - CTA */}
            <Col lg={4} md={12} className="mb-4 mb-lg-0 d-flex flex-column align-items-center justify-content-center">
              <h3 className="footer-title">¿Que esperas para hacerlo?</h3>
              <a
                href="https://wa.me/5492215582202?text=Hola,%20quiero%20más%20información"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-cta-button"
              >
                📱 Contáctanos Ahora
              </a>
            </Col>

            {/* Columna 3 - Redes sociales */}
            <Col lg={4} md={12} className="d-flex flex-column align-items-lg-end align-items-center">
              <h3 className="footer-title">Síguenos en Redes</h3>
              <p className="footer-text mb-2">Conecta con nosotros</p>
              <div className="social-links">
                <a 
                  href="https://wa.me/5492215582202" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="WhatsApp"
                >
                  <MessageCircle size={24} color="white" />
                </a>
                <a 
                  href="https://www.instagram.com/creditodiario.syb" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="Instagram"
                >
                  <Instagram size={24} color="white" />
                </a>
                <a 
                  href="https://www.facebook.com/yesica.tilleria" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="Facebook"
                >
                  <Facebook size={24} color="white" />
                </a>
              </div>
            </Col>
          </Row>

          <div className="footer-copyright">
            <p className="mb-0">© 2026 Catálogo de equipo comercial. Yesica Tille Todos los derechos reservados.</p>
          </div>
        </Container>
      </footer>

      {/* Modal de producto */}
      <ProductModal 
        show={showModal}
        onHide={() => setShowModal(false)}
        producto={selectedProduct}
        theme={theme}
      />
    </>
  );
};
