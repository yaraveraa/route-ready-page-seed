import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MENU } from "@/lib/menu";
import hero from "@/assets/hero-brunch.jpg";
import logo from "@/assets/logo_meraki.png.asset.json";
import cucei from "@/assets/logo-cucei-udg-blanco.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meraki Coffee & Food | Café y brunch en Guadalajara" },
      { name: "description", content: "Café de especialidad, desayunos artesanales, postres y barra de café para eventos en Guadalajara." },
      { property: "og:title", content: "Meraki Coffee & Food" },
      { property: "og:description", content: "Pasión por el café, desayunos artesanales y momentos inolvidables en Guadalajara." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["inicio", "Inicio"],
  ["menu", "Menú"],
  ["eventos", "Servicios para Eventos"],
  ["ubicacion", "Ubicación"],
  ["contacto", "Contacto"],
] as const;

const MAPS = "https://maps.app.goo.gl/JxjzWrpX2Ls7vFE76";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Events />
      <Contact />
      <Location />
      <Footer />
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#inicio" className="flex items-center gap-3">
          <img src={logo.url} alt="Logo Meraki" className="h-10 w-auto rounded bg-card" />
          <span className="font-serif text-lg font-semibold">Meraki Coffee &amp; Food</span>
        </a>
        <ul className="hidden gap-6 text-sm lg:flex">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="transition-colors hover:text-primary">{label}</a>
            </li>
          ))}
        </ul>
        <button className="rounded-md border border-border px-3 py-1.5 text-sm lg:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menú">
          {open ? "Cerrar" : "Menú"}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border px-5 py-3 lg:hidden">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2">{label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[92vh] items-center overflow-hidden pt-16">
      <img src={hero} alt="Latte, chilaquiles y pan artesanal" width={1600} height={912} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-espresso/60" />
      <div className="relative mx-auto max-w-6xl px-5 text-primary-foreground">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] opacity-90">Guadalajara, Jalisco</p>
        <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">Meraki Coffee &amp; Food</h1>
        <p className="mt-6 max-w-xl text-lg opacity-95 md:text-xl">
          Pasión por el café, desayunos artesanales y momentos inolvidables en Guadalajara
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#menu" className="rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground shadow-lg transition hover:brightness-110">Ver Menú</a>
          <a href="#contacto" className="rounded-full border border-primary-foreground/70 px-7 py-3 font-medium transition hover:bg-primary-foreground/10">Cotizar Evento</a>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="text-sm uppercase tracking-[0.25em] text-secondary">{kicker}</p>
      <h2 className="mt-2 text-4xl font-semibold md:text-5xl">{title}</h2>
    </div>
  );
}

function About() {
  const pillars = [
    ["Desayunos & Brunch", "Platillos mexicanos y clásicos preparados al momento."],
    ["Café de especialidad", "Granos seleccionados y baristas apasionados."],
    ["Postres artesanales", "Horneados cada día con ingredientes de calidad."],
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="Sobre nosotros" title="Hecho con el alma" />
      <p className="mx-auto max-w-2xl text-center text-lg text-muted-foreground">
        <em>Meraki</em> es poner el alma, la creatividad y el amor en lo que haces. Así preparamos cada taza,
        cada desayuno y cada postre: con dedicación artesanal para que cada visita se sienta como en casa.
      </p>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {pillars.map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-7 text-center">
            <h3 className="text-xl font-semibold text-primary">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Menu() {
  const [tab, setTab] = useState(MENU[0]!.id);
  const cat = MENU.find((c) => c.id === tab) ?? MENU[0]!;
  return (
    <section id="menu" className="scroll-mt-20 bg-muted py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="Nuestro menú" title="Para cada antojo" />
        <div role="tablist" className="mb-10 flex flex-wrap justify-center gap-2">
          {MENU.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={tab === c.id}
              onClick={() => setTab(c.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${tab === c.id ? "bg-espresso text-primary-foreground" : "bg-card hover:bg-accent"}`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {cat.items.map((i) => (
            <article key={i.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 rounded-xl bg-card p-5 shadow-xs">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">{i.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{i.desc}</p>
              </div>
              <span className="shrink-0 font-serif text-lg font-semibold text-primary">${i.price} MXN</span>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">Precios estimados en pesos mexicanos, sujetos a cambio.</p>
      </div>
    </section>
  );
}

function Events() {
  const services = [
    {
      t: "Barra de Café para Eventos",
      d: "Llevamos nuestro café de especialidad a tu evento: bodas, eventos corporativos, reuniones y celebraciones. Baristas profesionales, bebidas calientes y frías, y un montaje cálido y elegante.",
    },
    {
      t: "Alianza con Casa Meraki",
      d: "Servicio complementario de renta de vajilla y decoración para eventos en Guadalajara. Todo lo que necesitas para que tu mesa luzca impecable.",
    },
  ];
  return (
    <section id="eventos" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="Servicios especiales" title="Eventos con sabor Meraki" />
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s, idx) => (
          <div key={s.t} className={`rounded-3xl p-9 text-primary-foreground ${idx === 0 ? "bg-primary" : "bg-secondary"}`}>
            <span className="font-serif text-5xl opacity-60">0{idx + 1}</span>
            <h3 className="mt-3 text-2xl font-semibold">{s.t}</h3>
            <p className="mt-3 opacity-95">{s.d}</p>
            <a href="#contacto" className="mt-6 inline-block rounded-full bg-card px-5 py-2 text-sm font-medium text-foreground">Cotizar</a>
          </div>
        ))}
      </div>
    </section>
  );
}

type FormData = { nombre: string; email: string; telefono: string; tipo: string; fecha: string; personas: string; mensaje: string };
const EMPTY: FormData = { nombre: "", email: "", telefono: "", tipo: "", fecha: "", personas: "", mensaje: "" };
const TIPOS = ["Reservar una mesa", "Cotizar evento – Barra de café", "Cotizar evento – Casa Meraki"];

function validate(f: FormData) {
  const e: Partial<Record<keyof FormData, string>> = {};
  if (f.nombre.trim().length < 3) e.nombre = "Escribe tu nombre completo.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Correo no válido.";
  if (f.telefono.replace(/\D/g, "").length < 10) e.telefono = "Teléfono de al menos 10 dígitos.";
  if (!f.tipo) e.tipo = "Elige un tipo de solicitud.";
  if (!f.fecha) e.fecha = "Elige una fecha.";
  if (!(Number(f.personas) >= 1)) e.personas = "Indica el número de personas.";
  if (f.mensaje.trim().length < 5) e.mensaje = "Cuéntanos un poco más.";
  return e;
}

function Contact() {
  const [f, setF] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [sent, setSent] = useState<FormData | null>(null);

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSent(f);
      setF(EMPTY);
    }
  };
  const field = (k: keyof FormData) => ({
    id: k,
    value: f[k],
    onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }),
    className: "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-hidden focus:ring-2 focus:ring-ring",
  });
  const err = (k: keyof FormData) => errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>;

  return (
    <section id="contacto" className="scroll-mt-20 bg-muted py-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionTitle kicker="Reservaciones y cotizaciones" title="Hablemos" />
        {sent ? (
          <div className="rounded-2xl border border-secondary bg-card p-8">
            <h3 className="text-2xl font-semibold text-secondary">¡Solicitud enviada!</h3>
            <p className="mt-2 text-muted-foreground">Gracias, {sent.nombre}. Este es el resumen de tu solicitud:</p>
            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              {([["Tipo", sent.tipo], ["Fecha", sent.fecha], ["Personas", sent.personas], ["Correo", sent.email], ["Teléfono", sent.telefono]] as const).map(([k, v]) => (
                <div key={k}><dt className="font-medium">{k}</dt><dd className="text-muted-foreground">{v}</dd></div>
              ))}
              <div className="sm:col-span-2"><dt className="font-medium">Mensaje</dt><dd className="text-muted-foreground">{sent.mensaje}</dd></div>
            </dl>
            <button onClick={() => setSent(null)} className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground">Enviar otra solicitud</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-2xl bg-card p-7 sm:grid-cols-2">
            <div className="sm:col-span-2"><label htmlFor="nombre" className="text-sm font-medium">Nombre completo</label><input {...field("nombre")} />{err("nombre")}</div>
            <div><label htmlFor="email" className="text-sm font-medium">Correo electrónico</label><input type="email" {...field("email")} />{err("email")}</div>
            <div><label htmlFor="telefono" className="text-sm font-medium">Teléfono</label><input type="tel" {...field("telefono")} />{err("telefono")}</div>
            <div className="sm:col-span-2">
              <label htmlFor="tipo" className="text-sm font-medium">Tipo de solicitud</label>
              <select {...field("tipo")}>
                <option value="">Selecciona una opción</option>
                {TIPOS.map((t) => <option key={t}>{t}</option>)}
              </select>{err("tipo")}
            </div>
            <div><label htmlFor="fecha" className="text-sm font-medium">Fecha del evento/visita</label><input type="date" {...field("fecha")} />{err("fecha")}</div>
            <div><label htmlFor="personas" className="text-sm font-medium">Número de personas</label><input type="number" min={1} {...field("personas")} />{err("personas")}</div>
            <div className="sm:col-span-2"><label htmlFor="mensaje" className="text-sm font-medium">Mensaje / Comentarios</label><textarea rows={4} {...field("mensaje")} />{err("mensaje")}</div>
            <button type="submit" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:brightness-110 sm:col-span-2">Enviar solicitud</button>
          </form>
        )}
      </div>
    </section>
  );
}

function Location() {
  const hours = [["Lunes a Viernes", "8:00 – 20:00"], ["Sábado", "9:00 – 20:00"], ["Domingo", "9:00 – 15:00"]];
  return (
    <section id="ubicacion" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="Visítanos" title="Ubicación" />
      <div className="mx-auto grid max-w-4xl gap-8 rounded-3xl border border-border bg-card p-8 md:grid-cols-2">
        <div>
          <h3 className="text-xl font-semibold">Dirección</h3>
          <p className="mt-2 text-muted-foreground">Av. del Parque 139, San Andrés, 44810 Guadalajara, Jal.</p>
          <a href={MAPS} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground">Abrir en Google Maps</a>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Horarios</h3>
          <ul className="mt-2 space-y-2">
            {hours.map(([d, h]) => (
              <li key={d} className="flex justify-between border-b border-border pb-2 text-sm"><span>{d}</span><span className="text-muted-foreground">{h}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-espresso text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2">
        <div>
          <p className="font-serif text-2xl font-semibold">Meraki Coffee &amp; Food</p>
          <p className="mt-2 text-sm opacity-80">Av. del Parque 139, San Andrés, Guadalajara, Jal.</p>
          <p className="mt-6 text-xs opacity-70">© {new Date().getFullYear()} Meraki Coffee &amp; Food. Todos los derechos reservados.</p>
        </div>
        <div className="rounded-2xl border border-primary-foreground/20 p-6">
          <img src={cucei.url} alt="Universidad de Guadalajara – CUCEI" loading="lazy" className="h-auto w-full max-w-md" />
          <dl className="mt-5 grid gap-1.5 text-sm">
            <div><dt className="inline font-medium">Alumno: </dt><dd className="inline opacity-85">Yara Susana Vera Godínez</dd></div>
            <div><dt className="inline font-medium">Materia: </dt><dd className="inline opacity-85">Desarrollo de Aplicaciones Web en la Nube y Móviles</dd></div>
            <div><dt className="inline font-medium">Profesor: </dt><dd className="inline opacity-85">Mtro. Zeus Cobián</dd></div>
            <div><dt className="inline font-medium">Calendario: </dt><dd className="inline opacity-85">2026B</dd></div>
          </dl>
        </div>
      </div>
    </footer>
  );
}
