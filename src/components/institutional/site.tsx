import { Link } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Menu, X, MapPin, ArrowUpRight } from 'lucide-react';
import { images, navigation } from '@/lib/content';
export function CompanyName() {
  return (
    <span className="company-brand">
      <img
        className="company-logo"
        src="/nautilo-baez-logo.png"
        alt="Logo de Nautilo Baez Empresa Portuaria"
      />
      <span className="company-name">
        <strong>NAUTILO BAEZ <small>SRL</small></strong>
        <span>SERVICIOS PORTUARIOS</span>
      </span>
    </span>
  );
}

export function Header(){const [open,setOpen]=useState(false); const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);return <header className="site-header"><div className="header-inner"><Link to="/" aria-label="Nautilo Baez SRL — Inicio"><CompanyName/></Link><nav className="desktop-nav" aria-label="Navegación principal">{navigation.map(item=><Link key={item.to} to={item.to} activeProps={{className:'active'}} activeOptions={{exact:true}}>{item.label}{item.to==='/contacto'&&<ArrowUpRight size={14}/>}</Link>)}</nav><button className="menu-toggle" aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>{ready&&<span data-testid="site-ready" className="sr-only">Sitio listo</span>}</div>{open&&<nav className="mobile-nav" aria-label="Navegación móvil">{navigation.map(item=><Link key={item.to} to={item.to} onClick={()=>setOpen(false)}>{item.label}</Link>)}</nav>}</header>}
export function Footer(){return <footer className="site-footer"><div className="container footer-grid"><div><CompanyName/><p>Amarres y estiba.<br/>Puerto de San Pedro.</p></div><div><span className="eyebrow">EL SITIO</span><nav aria-label="Navegación del pie">{navigation.map(item=><Link key={item.to} to={item.to}>{item.label}</Link>)}</nav></div><div><span className="eyebrow">UBICACIÓN Y CONTACTO</span><p>Puerto de San Pedro<br/>Buenos Aires, Argentina.</p><p className="pending-contact">Teléfono: pendiente de confirmación<br/>Correo: pendiente de confirmación</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Nautilo Baez SRL. Todos los derechos reservados.</span><span>Identidad y actividad portuaria.</span></div></footer>}
export function SectionLabel({children}:{children:ReactNode}){return <div className="section-label"><span/>{children}</div>}
export function TextLink({to,children}:{to:typeof navigation[number]['to'];children:ReactNode}){return <Link className="text-link" to={to}>{children}<ArrowRight size={17}/></Link>}
export function Photo({src,alt,className=''}:{src:string;alt:string;className?:string}){return <figure className={`documentary-photo ${className}`}><img src={src} alt={`${alt}. Imagen ilustrativa generada, no es un registro de la empresa.`} loading="lazy"/><figcaption>IMAGEN ILUSTRATIVA · NO ES UN REGISTRO DE LA EMPRESA</figcaption></figure>}
export function Pending({children}:{children:ReactNode}){return <div className="pending"><span className="eyebrow">CONTENIDO POR INCORPORAR</span><p>{children}</p></div>}
export function ContactBand(){return <section className="contact-band"><div className="container"><div><SectionLabel>ESTAMOS EN SAN PEDRO</SectionLabel><h2>Conversemos.</h2><p>Un espacio para establecer contacto con Nautilo Baez SRL.</p></div><Link to="/contacto" className="button button-light">Contactar a la empresa <ArrowUpRight size={17}/></Link></div></section>}
export function PageIntro({label,title,description,image}:{label:string;title:string;description:string;image?:string}){return <section className={`page-intro ${image?'with-image':''}`}>{image&&<img className="intro-image" src={image} alt="Escena portuaria ilustrativa, no es un registro de Nautilo Baez SRL" fetchPriority="high"/>}<div className="container"><SectionLabel>{label}</SectionLabel><h1>{title}</h1><p>{description}</p></div>{image&&<span className="intro-caption">IMAGEN ILUSTRATIVA GENERADA</span>}</section>}
export function LocationLine(){return <span className="location-line"><MapPin size={14}/> PUERTO DE SAN PEDRO · BUENOS AIRES, ARGENTINA</span>}
export function ActivityBlocks(){return <div className="activity-grid">{[{title:'Amarres',image:images.amarres,text:'Espacio reservado para la descripción oficial de los servicios de amarre.'},{title:'Estiba',image:images.estiba,text:'Espacio reservado para la descripción oficial de las actividades de estiba.'}].map((item,i)=><article key={item.title}><Photo src={item.image} alt={item.title}/><div className="activity-body"><span className="activity-number">0{i+1}</span><div><h3>{item.title}</h3><p>{item.text}</p><span className="provisional-label">DESCRIPCIÓN PROVISIONAL</span></div></div></article>)}</div>}
