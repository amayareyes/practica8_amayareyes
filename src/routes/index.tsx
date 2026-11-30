import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Cross,
  Droplets,
  Heart,
  HeartHandshake,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  X,
  Footprints,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppointmentForm } from "@/components/appointment-form";
import {
  clinic,
  generalWhatsapp,
  mapsDirections,
  mapsSearch,
  services,
  whatsappUrl,
} from "@/lib/clinic";
import rehabilitationPhoto from "@/assets/clinic-rehabilitation.png.asset.json";
import cuceiLogo from "@/assets/cucei-logo.png";

const description =
  "Fisioterapia y atención complementaria en San José el Verde, Jalisco. Conoce nuestros servicios y solicita tu cita por WhatsApp en LTF Nancy Reyes M.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LTF Nancy Reyes M | Fisioterapia en San José el Verde" },
      { name: "description", content: description },
      { property: "og:title", content: "LTF Nancy Reyes M · Tu bienestar en buenas manos" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  ["Inicio", "inicio"],
  ["Servicios", "servicios"],
  ["Reseñas", "resenas"],
  ["Ubicación", "ubicacion"],
  ["Agendar cita", "agendar"],
] as const;
const serviceIcons = {
  joint: Footprints,
  face: Smile,
  heart: Heart,
  spine: Activity,
  hands: HeartHandshake,
  drop: Droplets,
  activity: Stethoscope,
  sparkle: Sparkles,
  cross: Cross,
};

function Stars({ small = false }: { small?: boolean }) {
  return (
    <div className="stars" aria-label="5 de 5 estrellas">
      {[1, 2, 3, 4, 5].map((number) => (
        <Star key={number} className={small ? "size-3" : "size-5"} />
      ))}
    </div>
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#inicio"
      aria-label="LTF Nancy Reyes M, ir al inicio"
      className="flex shrink-0 items-center gap-3"
    >
      <div
        className={
          footer
            ? "flex size-10 items-center justify-center rounded-lg bg-footer-foreground/10 text-footer-foreground"
            : "flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"
        }
      >
        <HeartHandshake className="size-6" strokeWidth={1.5} />
      </div>
      <div>
        <p
          className={
            footer
              ? "text-base font-semibold text-footer-foreground"
              : "text-base font-semibold text-primary"
          }
        >
          LTF Nancy Reyes M<span className="text-primary">.</span>
        </p>
        <p
          className={
            footer
              ? "mt-0.5 text-[9px] text-footer-muted"
              : "mt-0.5 text-[9px] text-muted-foreground"
          }
        >
          Fisioterapia y atención complementaria
        </p>
      </div>
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 550);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-50 rounded-md bg-background p-4 text-primary focus:fixed focus:left-4 focus:top-4 focus:not-sr-only"
      >
        Saltar al contenido
      </a>
      <header className="site-header">
        <div className="page-container flex h-[86px] items-center justify-between gap-5 max-md:h-[76px]">
          <Brand />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="nav-link">
                {label}
              </a>
            ))}
          </nav>
          <Button asChild variant="clinic" size="appointment" className="hidden md:inline-flex">
            <a href="#agendar">
              <CalendarDays />
              Agenda tu cita
              <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Navegación móvil"
            className="border-t border-border bg-background px-6 pb-6 lg:hidden"
          >
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-border py-4 text-sm text-foreground"
              >
                {label}
              </a>
            ))}
            <Button asChild variant="clinic" size="appointment" className="mt-5 w-full">
              <a href="#agendar" onClick={() => setMenuOpen(false)}>
                <CalendarDays />
                Agenda tu cita
              </a>
            </Button>
          </nav>
        )}
      </header>
      <main id="contenido" className="pt-[86px] max-md:pt-[76px]">
        <section id="inicio" className="hero">
          <div className="hero-photo-card">
            <img
              src={rehabilitationPhoto.url}
              className="hero-photo"
              alt="Área de rehabilitación del consultorio LTF Nancy Reyes M"
              width={960}
              height={1280}
              fetchPriority="high"
            />
          </div>
          <div className="page-container hero-content">
            <div className="hero-label">
              <span className="size-1.5 rounded-full bg-primary" />
              TU BIENESTAR, NUESTRA PRIORIDAD
            </div>
            <h1 className="hero-title">
              Recupera tu
              <br className="hidden md:block" /> bienestar,
              <br className="hidden md:block" /> <em>movimiento</em> y
              <br className="hidden md:block" /> calidad de vida.
            </h1>
            <p className="hero-description">
              En <strong className="font-medium text-foreground">LTF Nancy Reyes M</strong> te
              brindamos atención personalizada para ayudarte a recuperar tu movilidad y sentirte
              mejor.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="clinic" size="appointment">
                <a href="#agendar">
                  Agendar una cita
                  <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="clinicOutline" size="appointment">
                <a href={generalWhatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  Contactar por WhatsApp
                </a>
              </Button>
            </div>
            <div className="mt-7 flex items-center gap-2 text-[10px] text-muted-foreground">
              <MapPin className="size-3.5 text-primary" />
              San José el Verde, Jalisco
            </div>
          </div>
          <div className="hero-note">
            <span className="icon-tile size-9">
              <Heart className="size-5" />
            </span>
            <div>
              <p className="font-semibold text-foreground">Tu bienestar, en buenas manos</p>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Atención cercana y personalizada
              </p>
            </div>
          </div>
        </section>

        <div className="border-b border-border bg-background">
          <div className="page-container grid gap-6 py-7 md:grid-cols-3 md:gap-0">
            <div className="flex items-center justify-center gap-4 md:border-r md:border-border">
              <span className="icon-tile">
                <HeartHandshake className="size-6" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm font-medium">Atención personalizada</p>
                <p className="mt-1 text-[11px] text-muted-foreground">Cuidado enfocado en ti</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 md:border-r md:border-border">
              <span className="icon-tile">
                <Clock3 className="size-6" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm font-medium">Horarios accesibles</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Lun – sáb · 10:00 a.m. a 7:00 p.m.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <span className="icon-tile">
                <Star className="size-6" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm font-medium">5.0 estrellas en Google</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Stars small />
                  <span className="text-[10px] text-muted-foreground">19 reseñas</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section id="servicios" className="section-space bg-muted">
          <div className="page-container">
            <div className="reveal mb-10 text-center">
              <p className="section-eyebrow">CUIDAMOS DE TI</p>
              <h2 className="section-title">Nuestros servicios</h2>
              <p className="section-copy">Atención enfocada en tu bienestar y cuidado integral.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon];
                return (
                  <article key={service.name} className="service-card reveal">
                    <span className="icon-tile">
                      <Icon strokeWidth={1.5} className="size-6" />
                    </span>
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <Button asChild variant="service" className="mt-auto h-auto text-[11px]">
                      <a
                        href={whatsappUrl(
                          `Hola, quisiera solicitar información sobre el servicio de ${service.name} en LTF Nancy Reyes M.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Solicitar información
                        <ArrowUpRight />
                      </a>
                    </Button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="resenas" className="section-space bg-secondary/50">
          <div className="page-container grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
            <div className="reveal">
              <p className="section-eyebrow">CONFIANZA QUE NOS INSPIRA</p>
              <h2 className="section-title max-w-md">
                Nuestros pacientes
                <br />
                nos recomiendan
              </h2>
              <p className="section-copy max-w-md">
                Conoce las experiencias y opiniones de quienes han confiado en nuestros servicios.
              </p>
              <Button asChild variant="clinicOutline" size="appointment" className="mt-6">
                <a href={mapsSearch} target="_blank" rel="noopener noreferrer">
                  Ver reseñas en Google
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
            <div className="reveal flex flex-col items-center border-primary/15 py-5 text-center md:border-l">
              <p className="mb-4 text-sm font-medium">Valoración en Google</p>
              <div className="flex items-baseline gap-2">
                <span className="text-7xl font-semibold text-primary">5.0</span>
                <span className="text-xl text-muted-foreground">/ 5.0</span>
              </div>
              <div className="mt-5">
                <Stars />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">19 reseñas en Google</p>
              <span className="mt-5 flex items-center gap-1.5 text-[10px] text-primary">
                <ShieldCheck className="size-3.5" />
                Opiniones de nuestros pacientes
              </span>
            </div>
          </div>
        </section>

        <section id="ubicacion" className="section-space">
          <div className="page-container">
            <div className="reveal mb-10">
              <p className="section-eyebrow">CERCA DE TI</p>
              <h2 className="section-title">Encuéntranos</h2>
              <p className="section-copy">Te esperamos en San José el Verde, Jalisco.</p>
            </div>
            <div className="grid gap-10 lg:grid-cols-[.85fr_1.3fr]">
              <div className="reveal">
                <h3 className="mb-7 text-lg font-semibold text-primary">{clinic.name}</h3>
                <div className="space-y-6">
                  <ContactItem icon={MapPin} title="Dirección">
                    <p>{clinic.address}</p>
                  </ContactItem>
                  <ContactItem icon={Phone} title="Teléfono y WhatsApp">
                    <a href="tel:+523337228659" className="hover:text-primary">
                      {clinic.phone}
                    </a>
                  </ContactItem>
                  <ContactItem icon={Clock3} title="Horario de atención">
                    <p>
                      Lunes a sábado
                      <br />
                      10:00 a.m. a 7:00 p.m.
                    </p>
                  </ContactItem>
                </div>
                <Button asChild variant="clinic" size="appointment" className="mt-8">
                  <a href={mapsDirections} target="_blank" rel="noopener noreferrer">
                    <MapPin />
                    Cómo llegar
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
              <iframe
                className="reveal h-[370px] w-full rounded-lg border border-border max-md:h-[300px]"
                title="Ubicación del consultorio LTF Nancy Reyes M en Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(clinic.address)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section id="agendar" className="section-space bg-muted">
          <div className="page-container grid items-start gap-12 lg:grid-cols-[.85fr_1.3fr]">
            <div className="reveal">
              <p className="section-eyebrow">EL PRIMER PASO HACIA TU BIENESTAR</p>
              <h2 className="section-title">Agenda tu cita</h2>
              <p className="section-copy max-w-sm">
                Estamos listos para ayudarte. Déjanos tus datos y nos pondremos en contacto contigo.
              </p>
              <div className="mt-9 space-y-4">
                {[
                  "Atención personalizada",
                  "Horarios de lunes a sábado",
                  "Solicitud directa por WhatsApp",
                ].map((text) => (
                  <div key={text} className="flex items-center gap-3 text-xs">
                    <span className="flex size-5 items-center justify-center rounded-full bg-secondary text-primary">
                      <Check className="size-3" />
                    </span>
                    {text}
                  </div>
                ))}
              </div>
              <div className="mt-10 border-t border-border pt-7">
                <p className="text-xs text-muted-foreground">
                  ¿Prefieres contactarnos directamente?
                </p>
                <a
                  href="tel:+523337228659"
                  className="mt-3 flex items-center gap-2 text-xl font-semibold text-primary"
                >
                  <Phone className="size-5" />
                  {clinic.phone}
                </a>
              </div>
            </div>
            <div className="reveal">
              <AppointmentForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-footer text-footer-foreground">
        <div className="page-container grid gap-12 py-14 md:grid-cols-[1fr_1.1fr_.5fr]">
          <div>
            <Brand footer />
            <p className="mt-6 max-w-xs text-[11px] leading-7 text-footer-muted">
              {clinic.address}
            </p>
            <a
              href="tel:+523337228659"
              className="mt-3 flex items-center gap-2 text-xs text-footer-muted"
            >
              <Phone className="size-3.5" />
              {clinic.phone}
            </a>
            <p className="mt-3 text-[11px] leading-6 text-footer-muted">{clinic.hours}</p>
          </div>
          <div>
            <h2 className="mb-5 text-sm font-semibold">Proyecto académico</h2>
            <div className="space-y-2 text-[11px] leading-6 text-footer-muted">
              <p>Alumno: Amaya Itzel Reyes Nuñez</p>
              <p>Materia: Desarrollo de Aplicaciones Web en la Nube y Móviles</p>
              <p>Profesor: Zeus Emanuel Gutiérrez Cobián</p>
              <p>Calendario: 2026B</p>
            </div>
          </div>
          <div className="flex items-start md:justify-end">
            <div className="rounded-md bg-background p-4">
              <img
                src={cuceiLogo}
                alt="Logotipo de CUCEI, Universidad de Guadalajara"
                width={960}
                height={1358}
                loading="lazy"
                className="h-36 w-28 object-contain"
              />
            </div>
          </div>
        </div>
        <div className="border-t border-footer-muted/20">
          <div className="page-container flex flex-wrap items-center justify-between gap-3 py-6 pr-16 text-[10px] leading-6 text-footer-muted">
            <p>© 2026 LTF Nancy Reyes M. Todos los derechos reservados.</p>
            <a href="#inicio" className="flex items-center gap-2 hover:text-footer-foreground">
              Hecho para tu bienestar
              <Heart className="size-3" />
            </a>
          </div>
        </div>
      </footer>
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-center gap-3 max-md:bottom-4 max-md:right-4">
        {showTop && (
          <Button asChild variant="outline" size="icon" className="rounded-full shadow-soft">
            <a href="#inicio" aria-label="Volver arriba" title="Volver arriba">
              <ArrowUp />
            </a>
          </Button>
        )}
        <Button asChild variant="whatsapp" size="floating">
          <a
            href={generalWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            title="Contactar por WhatsApp"
          >
            <MessageCircle />
          </a>
        </Button>
      </div>
    </>
  );
}

function ContactItem({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="icon-tile size-10">
        <Icon className="size-5" strokeWidth={1.5} />
      </span>
      <div>
        <p className="mb-1.5 text-xs font-medium">{title}</p>
        <div className="max-w-xs text-xs leading-7 text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
