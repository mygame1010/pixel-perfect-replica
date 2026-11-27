import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Wrench,
  Music2,
  ShieldCheck,
  House,
  Check,
  WashingMachine,
  Flame,
  Zap,
  Tractor,
  Mic2,
  Camera,
  AudioLines,
  Lightbulb,
  Users,
  Clock3,
  BadgeCheck,
  HandCoins,
  HeartHandshake,
  CreditCard,
  Phone,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/quote-form";
import { WorkGallery } from "@/components/work-gallery";
import { PageMotion } from "@/components/page-motion";
import { business, serviceQuoteUrl } from "@/lib/business";
import stage from "@/assets/dj-stage.jpg.asset.json";
import technical from "@/assets/technical-work.jpg.asset.json";
import music from "@/assets/live-music.jpg.asset.json";

const description =
  "Maickel Letelier: reparación y mantenimiento electromecánico a domicilio, DJ, cantante, fotografía, sonido e iluminación para eventos en la Quinta Región de Chile.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maickel Letelier | Servicio técnico y eventos en la Quinta Región" },
      { name: "description", content: description },
      { property: "og:title", content: "Maickel Letelier — Soluciones técnicas y eventos" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  { label: "Inicio", id: "inicio" },
  { label: "Servicio técnico", id: "servicio-tecnico" },
  { label: "Eventos", id: "eventos" },
  { label: "Trabajos", id: "trabajos" },
  { label: "Contacto", id: "contacto" },
];
const technicalServices = [
  {
    icon: WashingMachine,
    title: "Electrodomésticos",
    services: [
      "Lavadoras y secadoras",
      "Hornos de mesada y empotrados",
      "Aspiradoras tradicionales y robot",
    ],
  },
  {
    icon: Flame,
    title: "Calefacción",
    services: [
      "Estufas a parafina y a gas",
      "Instalación de calefont",
      "Mantenimiento y reparación",
    ],
  },
  {
    icon: Zap,
    title: "Generadores eléctricos",
    services: ["Bencineros y petroleros", "Reparación especializada", "Mantenimiento preventivo"],
  },
  {
    icon: Tractor,
    title: "Maquinaria y herramientas",
    services: [
      "Cortadoras de pasto y tractores",
      "Motosierras y herramientas de jardín",
      "Herramientas eléctricas",
      "Motores de 2 y 4 tiempos",
    ],
  },
];
const eventServices = [
  {
    icon: Music2,
    title: "DJ profesional",
    text: "La música indicada para el ambiente de cada evento.",
  },
  {
    icon: Mic2,
    title: "Cantante en vivo",
    text: "Presentaciones musicales que conectan con tu público.",
  },
  { icon: Users, title: "Animación", text: "Energía y entretenimiento para cada celebración." },
  { icon: Camera, title: "Fotografía", text: "Los mejores momentos, capturados para siempre." },
  {
    icon: AudioLines,
    title: "Karaoke profesional",
    text: "El escenario está listo para que todos participen.",
  },
  {
    icon: Lightbulb,
    title: "Sonido e iluminación",
    text: "Equipamiento propio para una experiencia completa.",
  },
];
const reasons = [
  { icon: House, text: "Atención técnica a domicilio" },
  { icon: Clock3, text: "Diagnóstico rápido" },
  { icon: HandCoins, text: "Precios justos" },
  { icon: ShieldCheck, text: "Trabajo técnico garantizado" },
  { icon: AudioLines, text: "Equipamiento propio" },
  { icon: HeartHandshake, text: "Atención personalizada" },
  { icon: BadgeCheck, text: "Versatilidad y profesionalismo" },
];
function Wordmark() {
  return (
    <a className="wordmark" href="#inicio" aria-label="Maickel Letelier, inicio">
      <span className="monogram">
        ML<span className="sr-only">Maickel Letelier</span>
      </span>
      <span>
        <span className="brand-name">MAICKEL LETELIER</span>
        <span className="brand-detail block">Técnica · Música · Experiencias</span>
      </span>
    </a>
  );
}
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <PageMotion />
      <header className="site-header" id="inicio">
        <div className="container-shell header-inner">
          <Wordmark />
          <nav className="desktop-nav" aria-label="Navegación principal">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <Button asChild className="header-quote">
            <a href="#contacto">
              <MessageCircle /> Cotizar por WhatsApp
            </a>
          </Button>
          <Button
            variant="hero"
            size="icon"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegación móvil">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-photo"
            src={stage.url}
            alt="Escenario con sonido e iluminación en un evento nocturno"
            fetchPriority="high"
          />
          <div className="container-shell hero-content reveal">
            <div className="eyebrow location-label">
              <MapPin className="size-3.5 text-primary" /> Quinta Región, Chile
            </div>
            <h1 id="hero-title">
              Maickel
              <br />
              <span>Letelier.</span>
            </h1>
            <p className="hero-subtitle">
              Profesional electromecánico y especialista en entretenimiento y eventos.
            </p>
            <p className="hero-description">
              Soluciones técnicas para tu hogar y maquinaria, junto con experiencias de
              entretenimiento para eventos y celebraciones.
            </p>
            <div className="hero-actions">
              <Button size="lg" asChild>
                <a href="#servicio-tecnico">
                  <Wrench /> Servicio técnico <ArrowUpRight />
                </a>
              </Button>
              <Button size="lg" variant="hero" asChild>
                <a href="#eventos">
                  <Music2 /> Eventos y entretenimiento <ArrowUpRight />
                </a>
              </Button>
            </div>
            <div className="hero-assurance">
              <span>
                <ShieldCheck className="size-3.5 text-primary" /> Compromiso y profesionalismo
              </span>
              <span>
                <House className="size-3.5 text-primary" /> Atención a domicilio
              </span>
              <span>
                <Check className="size-3.5 text-primary" /> Todas las marcas
              </span>
            </div>
          </div>
        </section>
        <section className="area-band" aria-label="Áreas profesionales">
          <div className="container-shell">
            <div className="area-grid">
              <a href="#servicio-tecnico" className="area-card">
                <img
                  src={technical.url}
                  alt="Trabajo de diagnóstico y reparación electrónica"
                  loading="lazy"
                />
                <div className="area-card-content">
                  <Wrench className="area-icon size-7" />
                  <h2>Servicio técnico electromecánico</h2>
                  <p>Tu equipo en buenas manos. Tu hogar en marcha.</p>
                  <span className="area-link">
                    Reparación, instalación y mantenimiento <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </a>
              <a href="#eventos" className="area-card">
                <img src={music.url} alt="Músico sobre un escenario iluminado" loading="lazy" />
                <div className="area-card-content">
                  <Music2 className="area-icon size-7" />
                  <h2>Eventos y entretenimiento</h2>
                  <p>La energía que convierte un momento en un recuerdo.</p>
                  <span className="area-link">
                    DJ, música en vivo, fotografía y animación <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </a>
            </div>
            <p className="area-caption">DOS ESPECIALIDADES. UN MISMO COMPROMISO: HACERLO BIEN.</p>
          </div>
        </section>
        <section className="section technical-section" id="servicio-tecnico">
          <div className="container-shell">
            <div className="section-header">
              <div>
                <p className="eyebrow">
                  <Wrench className="size-3.5" /> Servicio técnico electromecánico
                </p>
                <h2>
                  Soluciones que vuelven
                  <br />a poner todo en marcha.
                </h2>
              </div>
              <p>
                Reparación, instalación y mantenimiento a domicilio. Atención cercana y
                especializada para tu hogar, equipos y maquinaria.
              </p>
            </div>
            <div className="service-grid">
              {technicalServices.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-symbol">
                    <service.icon className="size-6" />
                  </div>
                  <h3>{service.title}</h3>
                  <ul>
                    {service.services.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="brand-assurance">
              <BadgeCheck className="size-4 text-primary" /> Atención para todas las marcas y
              modelos.
            </p>
            <div className="generator-band">
              <Zap />
              <div className="generator-copy">
                <h3>Que un corte de luz no te encuentre desprevenido.</h3>
                <p>Mantenimiento y reparación de generadores bencineros y petroleros.</p>
              </div>
              <Button asChild className="generator-action">
                <a
                  href={serviceQuoteUrl("mantenimiento o reparación de un generador")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cotizar servicio <ArrowUpRight />
                </a>
              </Button>
            </div>
            <div className="mt-7 text-center">
              <Button asChild variant="outline" size="lg">
                <a
                  href={serviceQuoteUrl("servicio técnico electromecánico")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle /> Consultar por mi equipo <ArrowRight />
                </a>
              </Button>
            </div>
          </div>
        </section>
        <section className="section events-section" id="eventos">
          <div className="container-shell">
            <div className="section-header">
              <div>
                <p className="eyebrow">
                  <Music2 className="size-3.5" /> Eventos y entretenimiento
                </p>
                <h2>
                  Transformamos cada evento
                  <br />
                  en una experiencia memorable.
                </h2>
              </div>
              <p>
                Música, ambiente y momentos que se quedan contigo. Todo lo que necesitas para una
                celebración con identidad propia.
              </p>
            </div>
            <div className="events-layout">
              <img
                src={music.url}
                alt="Presentación musical en vivo en un escenario"
                className="events-photo"
                loading="lazy"
              />
              <div>
                <div className="event-services">
                  {eventServices.map((service) => (
                    <article className="event-service" key={service.title}>
                      <service.icon />
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                    </article>
                  ))}
                </div>
                <div className="event-capacity">
                  <strong>{business.eventCapacity}</strong>
                  <p>
                    personas de capacidad
                    <br />
                    con sonido e iluminación propios
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
              <p className="event-audience">
                Restaurantes y bares · Celebraciones privadas · Empresas y eventos
              </p>
              <Button asChild size="lg">
                <a href={serviceQuoteUrl("un evento")} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Cotizar mi evento <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </section>
        <section className="section" id="trabajos">
          <div className="container-shell">
            <div className="section-header">
              <div>
                <p className="eyebrow">En acción</p>
                <h2>El trabajo habla por sí solo.</h2>
              </div>
              <p>
                Momentos reales de música, sonido y entretenimiento. Conoce una parte de lo que
                hacemos.
              </p>
            </div>
            <WorkGallery />
          </div>
        </section>
        <section className="reasons-section">
          <div className="container-shell">
            <h2 className="section-title">El compromiso marca la diferencia.</h2>
            <div className="reasons-grid">
              {reasons.map((reason) => (
                <div className="reason" key={reason.text}>
                  <reason.icon />
                  <p>{reason.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section" id="contacto">
          <div className="container-shell contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">Conversemos</p>
              <h2 className="section-title">
                ¿Qué necesitas?
                <br />
                Busquemos la solución.
              </h2>
              <p>
                Ya sea un equipo que necesita volver a funcionar o un evento que merece ser
                especial, estoy para ayudarte.
              </p>
              <div className="contact-info">
                <MapPin />
                <div>
                  <h3>La Quinta Región es nuestra casa</h3>
                  <p>{business.towns.join(", ")} y alrededores.</p>
                </div>
              </div>
              <div className="contact-info">
                <CreditCard />
                <div>
                  <h3>Facilidades para tu pago</h3>
                  <p>
                    Hasta{" "}
                    <strong className="text-foreground">
                      {business.creditInstallments} cuotas con tarjeta de crédito.
                    </strong>
                    <br />
                    Tarjeta de débito y transferencia bancaria.
                  </p>
                </div>
              </div>
              <div className="contact-info">
                <Phone />
                <div>
                  <h3>Atención directa con Maickel</h3>
                  <a href="tel:+56933161561">{business.phone}</a>
                </div>
              </div>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container-shell">
          <div className="footer-top">
            <Wordmark />
            <nav className="footer-links" aria-label="Navegación de pie de página">
              <a href="#servicio-tecnico">Servicio técnico</a>
              <a href="#eventos">Eventos y entretenimiento</a>
              <a href="#contacto">
                Contacto <ArrowUpRight className="inline size-3" />
              </a>
            </nav>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getUTCFullYear()} Maickel Letelier. Todos los derechos reservados.</p>
            <p>Quinta Región, Chile</p>
          </div>
        </div>
      </footer>
      <Button asChild variant="floating" size="floating" className="whatsapp-float">
        <a
          href={business.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar a Maickel por WhatsApp"
          title="Contactar por WhatsApp"
        >
          <MessageCircle />
        </a>
      </Button>
    </>
  );
}
