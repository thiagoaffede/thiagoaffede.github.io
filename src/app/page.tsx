import ContactForm from "./contact-form";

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
    site: "https://seccioncanes.com",
    repo: "https://github.com/thiagoaffede/k9",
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
    place: "Shopping",
    when: "",
    desc: "Soporte a usuarios, mantenimiento de equipos y redes.",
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
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/thiagoaffede",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const sectionHead = (kicker: string, title: string, sub: string) => (
  <div className="text-center mb-14">
    <span className="text-xs font-semibold tracking-widest uppercase text-accent-hover">{kicker}</span>
    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-4">{title}</h2>
    <p className="text-surface-300 max-w-lg mx-auto">{sub}</p>
  </div>
);

const Tags = ({ tags }: { tags: string[] }) => (
  <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías">
    {tags.map((t) => (
      <li key={t} className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-surface-700 text-surface-200">
        {t}
      </li>
    ))}
  </ul>
);

const linkClass =
  "inline-flex items-center gap-1 text-xs font-semibold text-accent-hover hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded";

const ExtLink = ({ href, label, context }: { href: string; label: string; context: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {label}
    <span className="sr-only"> de {context} (se abre en una pestaña nueva)</span>
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5v5M19 5l-9 9M5 7v12h12" />
    </svg>
  </a>
);

const StatusBadge = ({ status }: { status: Project["status"] }) =>
  status ? (
    <span
      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
        status === "En producción"
          ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10"
          : status === "Funcionando, en desarrollo"
            ? "border-sky-500/40 text-sky-200 bg-sky-500/10"
            : "border-amber-500/40 text-amber-200 bg-amber-500/10"
      }`}
    >
      {status}
    </span>
  ) : null;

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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-white"
      >
        Saltar al contenido
      </a>

      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-surface-900/70 border-b border-surface-700/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-lg font-bold tracking-tight" aria-label="Thiago Affede, volver al inicio">
            TA<span className="text-accent-hover">.</span>
          </a>
          <nav aria-label="Principal" className="flex gap-4 sm:gap-6 text-sm font-medium text-surface-200">
            <a href="#projects" className="hover:text-white transition-colors">Proyectos</a>
            <a href="#about" className="hover:text-white transition-colors">Sobre mí</a>
            <a href="#contact" className="hover:text-white transition-colors">Contacto</a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="min-h-[90vh] flex items-center justify-center px-6 pt-24 pb-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 border border-surface-600 rounded-full px-4 py-1.5 text-xs text-surface-200 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" aria-hidden="true" />
              Disponible para proyectos freelance
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
              Hola, soy{" "}
              <span className="bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent">
                Thiago Affede
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-surface-300 max-w-2xl mx-auto leading-relaxed mb-10">
              Full-stack developer. Hace 3 años que desarrollo sistemas a medida para negocios reales
              (ERPs, marketplaces y apps web) con{" "}
              <span className="text-white font-medium">React</span>,{" "}
              <span className="text-white font-medium">Next.js</span>,{" "}
              <span className="text-white font-medium">Laravel</span> y{" "}
              <span className="text-white font-medium">TypeScript</span>, y varios ya están en producción.
              Tomo proyectos freelance y estoy abierto a sumarme a un equipo como desarrollador.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-7 py-3 rounded-lg text-sm font-semibold transition-all duration-300"
              >
                Ver proyectos
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-surface-500 hover:border-surface-300 text-surface-200 hover:text-white px-7 py-3 rounded-lg text-sm font-semibold transition-all duration-300"
              >
                Contactar
              </a>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-24 px-6 scroll-mt-16">
          <div className="max-w-5xl mx-auto">
            {sectionHead("Portfolio", "Proyectos", "Sistemas que construí de punta a punta, la mayoría para clientes reales.")}

            {/* Destacado */}
            <article className="grid md:grid-cols-2 gap-0 rounded-2xl border border-surface-700 bg-surface-800/50 overflow-hidden mb-6">
              <div className="bg-surface-700/40 p-4 sm:p-6 flex flex-col justify-center gap-4">
                <img
                  src={featured.image}
                  alt="Tablero de Pila en la compu: cuánto podés gastar hoy, calendario y estudio del día"
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="w-full h-auto rounded-lg shadow-2xl shadow-black/40"
                />
                <div className="grid grid-cols-3 gap-3">
                  {featured.phones.map((ph) => (
                    <img
                      key={ph.src}
                      src={ph.src}
                      alt={ph.alt}
                      width={300}
                      height={649}
                      loading="lazy"
                      className="w-full h-auto rounded-xl shadow-xl shadow-black/40"
                    />
                  ))}
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-accent/50 text-accent-hover bg-accent/10">
                    Proyecto destacado
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-surface-500 text-surface-200">
                    Proyecto propio
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{featured.title}</h3>
                <p className="text-sm text-surface-300 leading-relaxed mb-4">{featured.desc}</p>
                <ul className="text-sm text-surface-200 space-y-1.5 mb-5">
                  {featured.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-accent-hover" aria-hidden="true">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <Tags tags={featured.tags} />
              </div>
            </article>

            {[projects.filter((p) => p.image), projects.filter((p) => !p.image)].map((group, gi) => (
            <div
              key={gi}
              className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${gi === 0 ? "mb-5" : "lg:grid-cols-3"}`}
            >
              {group.map((p) => (
                <article
                  key={p.title}
                  className="flex flex-col p-5 rounded-xl border border-surface-700 bg-surface-800/50 hover:border-surface-500 transition-colors duration-300"
                >
                  {p.image && (
                    <img
                      src={p.image}
                      alt={`Captura del sitio de ${p.title}`}
                      width={960}
                      height={600}
                      loading="lazy"
                      className="w-full h-auto rounded-lg mb-4 border border-surface-700"
                    />
                  )}
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className="w-10 h-10 shrink-0 rounded-lg bg-surface-700 flex items-center justify-center text-lg"
                      aria-hidden="true"
                    >
                      {p.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white leading-tight mb-1">{p.title}</h3>
                      <StatusBadge status={p.status} />
                    </div>
                  </div>
                  <p className="text-sm text-surface-300 leading-relaxed mb-4 flex-1">{p.desc}</p>
                  <Tags tags={p.tags} />
                  {(p.site || p.repo) && (
                    <div className="flex gap-4 mt-4">
                      {p.site && <ExtLink href={p.site} label="Ver sitio" context={p.title} />}
                      {p.repo && <ExtLink href={p.repo} label="Ver código" context={p.title} />}
                    </div>
                  )}
                </article>
              ))}
            </div>
            ))}
            <p className="text-center text-sm text-surface-300 mt-8">
              Los proyectos sin link son de clientes o propios con código privado. Si querés ver algo en particular,{" "}
              <a href="#contact" className="text-accent-hover hover:text-white underline underline-offset-4">
                escribime
              </a>
              .
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24 px-6 bg-surface-800/30 scroll-mt-16">
          <div className="max-w-5xl mx-auto">
            {sectionHead("Sobre mí", "Experiencia y stack", "De soporte técnico a construir los sistemas que antes ayudaba a mantener.")}
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-sm font-semibold tracking-widest uppercase text-surface-200 mb-5">Experiencia</h3>
                <ol className="relative border-l border-surface-600 ml-2 space-y-8">
                  {experience.map((e) => (
                    <li key={e.role} className="pl-6 relative">
                      <span
                        className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent-hover"
                        aria-hidden="true"
                      />
                      <p className="font-semibold text-white">{e.role}</p>
                      <p className="text-sm text-surface-200">
                        {e.place}
                        {e.when && <span className="text-surface-300"> · {e.when}</span>}
                      </p>
                      <p className="text-sm text-surface-300 leading-relaxed mt-1.5">{e.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-widest uppercase text-surface-200 mb-5">Stack</h3>
                <dl className="space-y-5">
                  {stack.map((g) => (
                    <div key={g.group}>
                      <dt className="text-sm font-semibold text-white mb-2">{g.group}</dt>
                      <dd className="flex flex-wrap gap-2">
                        {g.items.map((i) => (
                          <span
                            key={i}
                            className="text-xs font-medium px-2.5 py-1 rounded-md border border-surface-600 bg-surface-800 text-surface-200"
                          >
                            {i}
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
        <section id="contact" className="py-24 px-6 scroll-mt-16">
          <div className="max-w-xl mx-auto">
            {sectionHead(
              "Contacto",
              "Hablemos",
              "¿Tenés un proyecto para tu negocio o una búsqueda laboral? Escribime y te respondo a la brevedad.",
            )}

            <ContactForm />

            <div className="flex justify-center gap-4 mt-10">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-12 h-12 rounded-full border border-surface-600 bg-surface-800/50 flex items-center justify-center text-surface-200 hover:border-accent hover:text-accent-hover hover:bg-accent/10 transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-8 px-6 border-t border-surface-800">
        <div className="max-w-5xl mx-auto text-center text-sm text-surface-300">
          © {new Date().getFullYear()} Thiago Affede
        </div>
      </footer>
    </>
  );
}
