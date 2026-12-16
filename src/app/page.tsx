import ContactForm from "./contact-form";
import { HoverPreview, Reveal, RisingWordmark, ScrollWords, Spotlight, StackedServices } from "./motion";

const SITE_URL = "https://thiagoaffede.github.io";

type Project = {
  title: string;
  desc: string;
  tags: string[];
  icon: string;
  status?: "En producción" | "En desarrollo" | "Startup en desarrollo" | "Funcionando, en desarrollo";
  site?: string;
  repo?: string;
  image?: string;
};

const featured = {
  title: "Pila — Finanzas personales",
  desc: "App instalable (PWA) para manejar la plata en pesos con la inflación en cuenta: cuánto podés gastar hoy, vencimientos, cuotas, presupuestos y si tu sueldo le gana al IPC. Los índices (IPC, ICL) y las escalas salariales de Comercio se actualizan solos desde fuentes oficiales, lee boletas en PDF y funciona sin conexión. También organiza la facu y el súper.",
  highlights: [
    "Datos oficiales automáticos (IPC, ICL, escalas FAECYS)",
    "Lectura de PDFs y fotos de boletas, con IA opcional",
    "Tests con Vitest sobre Postgres en memoria",
  ],
  tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Tailwind", "Vitest", "PWA"],
  image: "/proyectos/pila.webp",
  phones: [
    { src: "/proyectos/pila-inicio.webp", alt: "Pila en el celu: cuánto podés gastar hoy" },
    { src: "/proyectos/pila-presupuesto.webp", alt: "Pila en el celu: presupuesto y vencimientos" },
    { src: "/proyectos/pila-reporte.webp", alt: "Pila en el celu: reporte mensual con inflación" },
  ],
};

const projects: Project[] = [
  {
    title: "K9 — Gestión Canina",
    desc: "Sistema para la Sección Canes de una unidad policial. Reemplazó el registro en papel: perros, vacunas, controles veterinarios, entrenamiento, incidentes y guías, con roles y auditoría de cada acción.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Supabase", "Tailwind"],
    icon: "🐾",
    status: "En producción",
    image: "/proyectos/k9.webp",
  },
  {
    title: "Contenedores — ERP",
    desc: "Sistema de gestión para alquiler de contenedores. Pedidos, obradores, liquidaciones automáticas con prorrateo, choferes y clientes. Lo usa una empresa de Bahía Blanca todos los días.",
    tags: ["VB.NET", "ASP.NET", "SQL Server", "Bootstrap", "jQuery"],
    icon: "🗄️",
    status: "En producción",
  },
  {
    title: "Qzero Energy Building",
    desc: "Sitio con configurador interactivo de espejos touch: vista previa en tiempo real, selección de temperatura LED y pedido de presupuesto por email.",
    tags: ["Next.js", "React 19", "TypeScript", "Tailwind", "Nodemailer"],
    icon: "🪞",
    status: "En producción",
    site: "https://www.qzero.pt/",
    image: "/proyectos/qzero.webp",
  },
  {
    title: "Qzero SyS — ERP Climatización",
    desc: "ERP para Qzero Energy Building: productos, stock, hojas de obra, cuadros de potencia, encomiendas, precios y tickets de soporte, con API REST y exportación a PDF y Excel.",
    tags: ["Laravel", "PHP", "Blade", "MySQL", "DOMPDF", "PhpSpreadsheet"],
    icon: "⚡",
    status: "En producción",
  },
  {
    title: "ZYNC — Climatización inteligente",
    desc: "Mi marca propia de calefacción por infrarrojos, importada de Corea. Diseñé y desarrollé el sitio: catálogo con especificaciones, formulario de presupuesto, SEO y deploy automático.",
    tags: ["Astro", "Tailwind", "Cloudflare Pages"],
    icon: "🔥",
    status: "En producción",
    site: "https://zync.ar",
    image: "/proyectos/zync.webp",
  },
  {
    title: "Slant Garage — Taller mecánico",
    desc: "Gestión para un taller: clientes, vehículos, presupuestos y órdenes de trabajo. Lee el PDF oficial de precios de ATAIA y calcula la mano de obra según marca, modelo, año y motor.",
    tags: ["Next.js", "TypeScript", "Supabase", "PDF.js"],
    icon: "🔩",
    status: "Funcionando, en desarrollo",
  },
  {
    title: "Fixaro — Marketplace",
    desc: "Marketplace inverso de servicios del hogar: publicás tu problema y profesionales cercanos te mandan presupuesto. Geolocalización con privacidad y chat integrado.",
    tags: ["Laravel", "PHP", "Livewire", "Alpine.js", "MySQL", "OpenStreetMap"],
    icon: "🔧",
    status: "Startup en desarrollo",
  },
];

const experience = [
  {
    role: "Soporte técnico N2",
    place: "Megatech, para TGS",
    when: "Actualidad",
    desc: "Resolución de incidentes escalados, diagnóstico de fallas y atención a usuarios.",
  },
  {
    role: "Desarrollador full-stack freelance",
    place: "Proyectos propios y para clientes",
    when: "~3 años",
    desc: "Sistemas a medida de punta a punta: relevamiento, base de datos, desarrollo, deploy y soporte. Varios están en producción.",
  },
  {
    role: "Auxiliar de sistemas",
    place: "Bahía Blanca Plaza Shopping",
    when: "",
    desc: "Soporte a usuarios, mantenimiento de equipos y redes. También desarrollé herramientas internas.",
  },
];

const stack = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Astro", "HTML y CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "Laravel", "PHP", ".NET / VB.NET"] },
  { group: "Datos", items: ["PostgreSQL", "MySQL", "SQL Server", "Supabase", "Drizzle ORM"] },
  { group: "Herramientas", items: ["Git y GitHub", "Vercel", "Cloudflare", "Vitest"] },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/thiagoaffede",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/thiagoaffede",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const services = [
  {
    n: "01",
    title: "Sistemas de gestión",
    desc: "ERPs y sistemas internos a medida: stock, pedidos, liquidaciones, roles y reportes. Reemplazo planillas y papel por algo que el equipo usa todos los días.",
  },
  {
    n: "02",
    title: "Apps web y PWA",
    desc: "Aplicaciones que se instalan en el celu y la compu, funcionan sin conexión y se conectan con datos y APIs externas.",
  },
  {
    n: "03",
    title: "Sitios y landings",
    desc: "Sitios rápidos y bien posicionados para marcas y negocios, con catálogo, formularios de presupuesto y deploy automático.",
  },
];

const productionCount = projects.filter((p) => p.status === "En producción").length;

const Kicker = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p
    className={`font-mono text-xs uppercase tracking-[0.2em] flex items-center gap-2 ${
      light ? "text-white/85" : "text-muted"
    }`}
  >
    <span className={light ? "text-white" : "text-accent"} aria-hidden="true">
      ✦
    </span>
    {children}
  </p>
);

const Arrow = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
  </svg>
);

const ExtLink = ({ href, label, context }: { href: string; label: string; context: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="relative z-10 inline-flex items-center gap-1 text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-dark transition-colors"
  >
    {label}
    <span className="sr-only"> de {context} (se abre en una pestaña nueva)</span>
    <Arrow className="w-3.5 h-3.5" />
  </a>
);

const StatusBadge = ({ status }: { status: Project["status"] }) =>
  status ? (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${
        status === "En producción" ? "text-emerald-700" : status === "Funcionando, en desarrollo" ? "text-sky-700" : "text-amber-700"
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  ) : null;

const btnPrimary =
  "inline-flex items-center gap-2 bg-accent hover:bg-ink text-white px-6 py-3.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const btnDark =
  "inline-flex items-center gap-2 bg-ink hover:bg-accent text-white px-6 py-3.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Thiago Affede",
    url: SITE_URL,
    jobTitle: "Full-stack developer",
    address: { "@type": "PostalAddress", addressLocality: "Bahía Blanca", addressCountry: "AR" },
    knowsAbout: stack.flatMap((g) => g.items),
    sameAs: socials.map((s) => s.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-ink focus:text-white"
      >
        Saltar al contenido
      </a>

      {/* NAV */}
      <header className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#" className="text-xl font-extrabold tracking-tight" aria-label="Thiago Affede, volver al inicio">
            TA<span className="text-accent">.</span>
          </a>
          <nav aria-label="Principal" className="hidden sm:flex gap-8 text-sm font-medium text-muted">
            <a href="#servicios" className="hover:text-ink transition-colors">Qué hago</a>
            <a href="#projects" className="hover:text-ink transition-colors">Proyectos</a>
            <a href="#about" className="hover:text-ink transition-colors">Sobre mí</a>
          </nav>
          <a href="#contact" className="bg-ink hover:bg-accent text-white text-sm font-semibold px-4 py-2 transition-colors">
            Contactame
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <div className="relative">
        <section className="relative overflow-hidden px-5 sm:px-8 pt-10 sm:pt-14 pb-16 lg:sticky lg:top-16 lg:min-h-[calc(100svh-4rem)]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider text-muted mb-8 sm:mb-10">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" aria-hidden="true" />
                Disponible para freelance
              </span>
              <span>Bahía Blanca, Argentina</span>
            </div>

            <h1 className="relative font-extrabold tracking-[-0.05em] leading-[0.85] text-[clamp(3.5rem,13vw,12rem)]">
              <span className="sr-only">Thiago Affede, </span>
              <span className="block">Full-stack</span>{" "}
              <span className="block text-right">
                Developer<span className="text-accent">.</span>
              </span>
            </h1>

            <div className="relative mt-10 lg:-mt-14 grid lg:grid-cols-[1fr_1.3fr_0.8fr] gap-10 items-end">
              <div className="max-w-sm order-2 lg:order-1">
                <p className="text-2xl font-bold mb-3">Hola, soy Thiago Affede.</p>
                <p className="text-muted leading-relaxed mb-7">
                  Hace 3 años que desarrollo sistemas a medida para negocios reales con React, Next.js,
                  Laravel y TypeScript. Tomo proyectos freelance y estoy abierto a sumarme a un equipo.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#projects" className={btnPrimary}>
                    Ver proyectos <Arrow />
                  </a>
                  <a href="#contact" className={btnDark}>
                    Hablemos
                  </a>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:-rotate-3">
                <Spotlight
                  src="/proyectos/pila.webp"
                  alt="Pila, una de mis apps: tablero con cuánto podés gastar hoy, calendario y estudio del día"
                  width={1200}
                  height={750}
                />
              </div>

              <dl className="order-3 grid grid-cols-3 lg:grid-cols-1 gap-6 lg:text-right lg:pt-24">
                {[
                  { v: "3", l: "años programando" },
                  { v: `${projects.length + 1}`, l: "proyectos" },
                  { v: `${productionCount}`, l: "en producción" },
                ].map((s) => (
                  <div key={s.l}>
                    <dt className="sr-only">{s.l}</dt>
                    <dd className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                      {s.v}
                      <span className="text-accent">+</span>
                    </dd>
                    <dd className="font-mono text-[11px] uppercase tracking-wider text-muted mt-1">{s.l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* STATEMENT: the orange panel slides over the pinned hero */}
        <section className="relative z-10 bg-accent text-white px-5 sm:px-8 py-28 sm:py-40 min-h-[100svh] flex items-center">
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex justify-center mb-8">
              <Kicker light>Lo que hago</Kicker>
            </div>
            <ScrollWords
              className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]"
              text="Convierto procesos en papel y planillas en sistemas que la gente usa todos los días. De la idea al deploy, y después también."
            />
            <a href="#servicios" className="mt-10 inline-flex items-center gap-2 bg-ink hover:bg-white hover:text-ink text-white px-6 py-3.5 text-sm font-semibold transition-colors">
              Cómo trabajo <Arrow />
            </a>
          </div>
        </section>

        </div>

        {/* SERVICES */}
        <section id="servicios" aria-label="Qué hago" className="relative z-10 scroll-mt-16">
          <StackedServices services={services} image="/proyectos/fondo-servicios.webp" />
        </section>

        {/* PROJECTS */}
        <section id="projects" className="px-5 sm:px-8 py-24 bg-card border-y border-line scroll-mt-16">
          <div className="max-w-7xl mx-auto">
            <Reveal className="grid lg:grid-cols-[1fr_2fr] gap-6 mb-14">
              <Kicker>Proyectos</Kicker>
              <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[0.95]">
                Cada proyecto resuelve un problema real<span className="text-accent">.</span>
              </h2>
            </Reveal>

            {/* Destacado */}
            <article className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center bg-paper border border-line p-5 sm:p-8 mb-16">
              <div className="grid grid-cols-[2.2fr_1fr] gap-4 items-end">
                <img
                  src={featured.image}
                  alt="Tablero de Pila en la compu: cuánto podés gastar hoy, calendario y estudio del día"
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="w-full h-auto border border-line"
                />
                <img
                  src={featured.phones[0].src}
                  alt={featured.phones[0].alt}
                  width={300}
                  height={649}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl border border-line shadow-xl"
                />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-dark mb-3">
                  Destacado · Proyecto propio
                </p>
                <h3 className="text-4xl font-extrabold tracking-tight mb-4">{featured.title}</h3>
                <p className="text-muted leading-relaxed mb-5">{featured.desc}</p>
                <ul className="space-y-2 mb-6">
                  {featured.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm">
                      <span className="text-accent font-bold" aria-hidden="true">→</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
                  {featured.tags.map((t) => (
                    <li key={t} className="font-mono text-[11px] uppercase tracking-wider border border-line rounded-full px-3 py-1">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Lista */}
            <HoverPreview>
            <ol className="border-t border-ink">
              {projects.map((p, i) => (
                <li key={p.title} data-preview={p.image} className="group relative border-b border-line hover:bg-paper/60 transition-colors">
                  <article className="grid grid-cols-[2.5rem_1fr] lg:grid-cols-[3rem_1.1fr_1.6fr_auto] gap-x-4 gap-y-3 py-7 lg:items-start">
                    <span className="font-mono text-sm text-muted pt-1">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight group-hover:text-accent-dark transition-colors">
                        {p.title}
                      </h3>
                      <div className="mt-1.5">
                        <StatusBadge status={p.status} />
                      </div>
                    </div>
                    <div className="col-start-2 lg:col-start-auto">
                      <p className="text-muted leading-relaxed mb-3">{p.desc}</p>
                      <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías">
                        {p.tags.map((t) => (
                          <li key={t} className="font-mono text-[10px] uppercase tracking-wider border border-line rounded-full px-2.5 py-0.5 text-muted">
                            {t}
                          </li>
                        ))}
                      </ul>
                      {p.image && (
                        <img
                          src={p.image}
                          alt={`Captura de ${p.title}`}
                          width={960}
                          height={600}
                          loading="lazy"
                          className="lg:hidden mt-4 w-full h-auto border border-line"
                        />
                      )}
                    </div>
                    <div className="col-start-2 lg:col-start-auto flex lg:flex-col gap-4 lg:gap-2 lg:items-end lg:min-w-28">
                      {p.site && <ExtLink href={p.site} label="Sitio" context={p.title} />}
                      {p.repo && <ExtLink href={p.repo} label="Código" context={p.title} />}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
            </HoverPreview>
            <p className="font-mono text-xs uppercase tracking-wider text-muted mt-8">
              Los proyectos sin link son de clientes o propios con código privado.{" "}
              <a href="#contact" className="text-ink underline decoration-accent decoration-2 underline-offset-4">
                Pedime una demo
              </a>
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="px-5 sm:px-8 py-24 scroll-mt-16">
          <div className="max-w-7xl mx-auto">
            <Reveal className="grid lg:grid-cols-[1fr_2fr] gap-6 mb-14">
              <Kicker>Sobre mí</Kicker>
              <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[0.95]">
                De soporte técnico a construir los sistemas<span className="text-accent">.</span>
              </h2>
            </Reveal>
            <div className="grid lg:grid-cols-2 gap-14">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">Experiencia</h3>
                <ol className="border-t border-ink">
                  {experience.map((e) => (
                    <li key={e.role} className="border-b border-line py-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-xl font-bold tracking-tight">{e.role}</p>
                        {e.when && <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{e.when}</p>}
                      </div>
                      <p className="text-sm font-medium text-accent-dark mt-0.5">{e.place}</p>
                      <p className="text-muted leading-relaxed mt-2">{e.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">Stack</h3>
                <dl className="border-t border-ink">
                  {stack.map((g) => (
                    <div key={g.group} className="border-b border-line py-6 grid sm:grid-cols-[9rem_1fr] gap-3">
                      <dt className="text-xl font-bold tracking-tight">{g.group}</dt>
                      <dd className="flex flex-wrap gap-2">
                        {g.items.map((it) => (
                          <span key={it} className="font-mono text-[11px] uppercase tracking-wider border border-line bg-card rounded-full px-3 py-1">
                            {it}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-5 sm:px-8 py-24 bg-ink text-white scroll-mt-16">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">
            <div>
              <Kicker light>Contacto</Kicker>
              <h2 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[0.9] mt-6 mb-6">
                Hablemos<span className="text-accent">.</span>
              </h2>
              <p className="text-white/75 text-lg leading-relaxed max-w-md mb-8">
                ¿Tenés un proyecto para tu negocio o una búsqueda laboral? Escribime y te respondo a la brevedad.
              </p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/25 hover:border-accent hover:bg-accent px-4 py-2.5 text-sm font-semibold transition-colors"
                  >
                    {s.icon}
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="bg-paper text-ink p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-ink text-white px-5 sm:px-8 pt-6 pb-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <RisingWordmark>
            <p
              className="font-extrabold tracking-[-0.06em] leading-none text-[clamp(3.5rem,15vw,14rem)] text-white/95 select-none"
              aria-hidden="true"
            >
              Thiago<span className="text-accent">.</span>
            </p>
          </RisingWordmark>
          <div className="flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 mt-4 font-mono text-xs uppercase tracking-wider text-white/60">
            <span>© {new Date().getFullYear()} Thiago Affede</span>
            <a href="#" className="hover:text-white">Volver arriba ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
