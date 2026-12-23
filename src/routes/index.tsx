import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { images, pageHead } from '@/lib/content';
import { SectionLabel, TextLink, Photo, ContactBand, ActivityBlocks, LocationLine } from '@/components/institutional/site';
export const Route = createFileRoute('/')({head:()=>pageHead('Amarres y estiba en San Pedro','Nautilo Baez SRL. Empresa de servicios portuarios, amarres y estiba en el Puerto de San Pedro, Buenos Aires, Argentina.','/'),component:Home});

function Home() {
  return (
    <main id="contenido">
      <section className="home-hero">
        <img
          className="hero-image"
          src='/Portada.jpeg'
          alt="Buque mercante en el Puerto de San Pedro. Imagen ilustrativa."
          fetchPriority="high"
        />

        <div className="hero-shade" />

        <div className="container hero-content">
          <SectionLabel>NAUTILO BAEZ SRL</SectionLabel>

          <h1>
            Identidad portuaria.
            <br />
            <em>Amarres y estiba.</em>
          </h1>

          <p>
            Servicios portuarios en el Puerto de San Pedro,
            <br className="desktop-break" /> provincia de Buenos Aires, Argentina.
          </p>

          <div className="hero-buttons">
            <Link to="/quienes-somos" className="button button-light">
              Conocer la empresa <ArrowRight size={17} />
            </Link>

            <Link to="/contacto" className="button button-outline">
              Contacto <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="hero-bottom container">
          <LocationLine />
          <a href="#presentacion" aria-label="Descubrir la empresa">
            <ArrowDown size={20} />
          </a>
        </div>

        <span className="hero-caption">
          IMAGEN ILUSTRATIVA GENERADA · NO ES UN REGISTRO DE LA EMPRESA
        </span>
      </section>

      <section className="container intro-section" id="presentacion">
        <div className="intro-copy">
          <SectionLabel>QUIÉNES SOMOS</SectionLabel>
          <h2>
            Una empresa.
            <br />
            Un entorno.
            <br />
            <em>La actividad portuaria.</em>
          </h2>

          <p>
            Nautilo Baez SRL es una empresa dedicada a servicios portuarios,
            principalmente amarres y estiba, con actividad en el Puerto de San Pedro.
          </p>

          <p className="secondary-copy">
            Este espacio se completará con la presentación institucional oficial de la empresa.
          </p>

          <TextLink to="/quienes-somos">Más sobre Nautilo Baez SRL</TextLink>
        </div>

        <div className="intro-photo">
          <Photo src={images.amarres} alt="Detalle de cabos de amarre" />
          <div className="photo-note">
            <span>01 /</span>
            <p>
              Vinculados al puerto.
              <br />
              Presentes en San Pedro.
            </p>
          </div>
        </div>
      </section>

      <section className="activities-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <SectionLabel>NUESTRA ACTIVIDAD</SectionLabel>
              <h2>Amarres y estiba.</h2>
            </div>
            <p>
              Dos actividades que definen
              <br />
              nuestra especialización portuaria.
            </p>
          </div>
          <ActivityBlocks />
        </div>
      </section>

      <section className="history-preview container">
        <Photo src={images.estiba} alt="Instalaciones de un puerto comercial" />
        <div>
          <SectionLabel>NUESTRA HISTORIA</SectionLabel>
          <h2>
            Una historia
            <br />
            <em>por contar.</em>
          </h2>
          <p>
            Los orígenes, las personas y la evolución de Nautilo Baez SRL tendrán aquí su lugar.
          </p>
          <p className="secondary-copy">
            Relato institucional y archivo histórico pendientes de incorporación.
          </p>
          <TextLink to="/historia">Descubrir nuestra historia</TextLink>
        </div>
      </section>

      <section className="gallery-preview container">
        <div className="section-heading">
          <div>
            <SectionLabel>MIRADA PORTUARIA</SectionLabel>
            <h2>El puerto, en imágenes.</h2>
          </div>
          <TextLink to="/fotos">Visitar la galería</TextLink>
        </div>

        <div className="preview-photos">
          <Photo src={images.puerto} alt="Buque mercante" />
          <Photo src={images.estiba} alt="Muelles y grúas" />
          <Photo src={images.amarres} alt="Amarres" />
        </div>

        <p className="gallery-disclaimer">
          Selección ilustrativa. Las fotografías originales de Nautilo Baez SRL se incorporarán próximamente.
        </p>
      </section>

      <ContactBand />
    </main>
  );
}

