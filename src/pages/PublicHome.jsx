import React from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardList,
  Dumbbell,
  HeartPulse,
  Layers3,
  LockKeyhole,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";

const modules = [
  {
    icon: CalendarDays,
    title: "Planificación",
    description: "Organizá microciclos, sesiones, partidos y tareas en un calendario compartido.",
    color: "text-blue-300",
    surface: "bg-blue-400/10",
  },
  {
    icon: Activity,
    title: "Carga externa",
    description: "Centralizá GPS, perfiles, acumulados y comparaciones con demandas competitivas.",
    color: "text-emerald-300",
    surface: "bg-emerald-400/10",
  },
  {
    icon: HeartPulse,
    title: "Salud y nutrición",
    description: "Seguimiento médico, disponibilidad, controles antropométricos y alertas.",
    color: "text-rose-300",
    surface: "bg-rose-400/10",
  },
  {
    icon: Target,
    title: "Partidos y minutos",
    description: "Convocatorias, formaciones, minutos jugados e historial competitivo conectado.",
    color: "text-amber-300",
    surface: "bg-amber-400/10",
  },
  {
    icon: Dumbbell,
    title: "Fuerza y evaluaciones",
    description: "Bibliotecas, sesiones de gimnasio, test físicos y evolución individual.",
    color: "text-violet-300",
    surface: "bg-violet-400/10",
  },
  {
    icon: BarChart3,
    title: "Informes",
    description: "Convertí la información diaria en reportes claros para el cuerpo técnico.",
    color: "text-cyan-300",
    surface: "bg-cyan-400/10",
  },
];

const benefits = [
  {
    icon: Layers3,
    title: "Toda la operación conectada",
    description: "La sesión y el partido ordenan la información de cada área, sin planillas aisladas.",
  },
  {
    icon: TrendingUp,
    title: "Decisiones más rápidas",
    description: "Detectá tendencias, alertas y jugadores que requieren atención desde un mismo lugar.",
  },
  {
    icon: ShieldCheck,
    title: "Un espacio seguro por club",
    description: "Cada organización trabaja con sus planteles, identidad, roles y datos independientes.",
  },
];

const roles = [
  "Cuerpo técnico",
  "Preparación física",
  "Área médica",
  "Nutrición",
  "Analistas",
  "Dirigencia",
];

function BrandMark({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`${compact ? "h-9 w-9 rounded-xl" : "h-10 w-10 rounded-2xl"} relative flex items-center justify-center overflow-hidden border border-emerald-300/20 bg-emerald-300/10 shadow-[0_0_30px_rgba(52,211,153,0.12)]`}>
        <span className="text-xs font-black tracking-[-0.08em] text-emerald-300">PP</span>
        <span className="absolute bottom-1.5 left-2 right-2 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
      </div>
      <div>
        <p className="text-[15px] font-black tracking-[-0.03em] text-white">
          Performance<span className="text-emerald-300">Pitch</span>
        </p>
        {!compact && <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-zinc-600">Club performance platform</p>}
      </div>
    </div>
  );
}

function ProductPreview() {
  const bars = [42, 58, 46, 78, 65, 92, 72];
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div className="absolute -inset-10 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-zinc-950/90 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-4">
        <div className="mb-3 flex items-center justify-between rounded-2xl border border-white/5 bg-zinc-900/80 px-4 py-3">
          <BrandMark compact />
          <div className="flex items-center gap-2">
            <span className="hidden rounded-lg border border-white/5 bg-zinc-950 px-3 py-1.5 text-[10px] font-semibold text-zinc-400 sm:block">Plantel principal</span>
            <span className="h-8 w-8 rounded-full border border-emerald-300/20 bg-emerald-300/10" />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1.45fr_0.75fr]">
          <div className="rounded-2xl border border-white/5 bg-zinc-900/70 p-4">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-600">Carga semanal</p>
                <p className="mt-1 text-lg font-black text-white">Microciclo competitivo</p>
              </div>
              <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[9px] font-bold text-emerald-300">EN RANGO</span>
            </div>
            <div className="flex h-36 items-end gap-2.5">
              {bars.map((height, index) => (
                <div key={height + index} className="flex h-full flex-1 flex-col justify-end gap-2">
                  <div
                    className={`w-full rounded-t-lg ${index === 5 ? "bg-gradient-to-t from-emerald-600 to-emerald-300" : "bg-zinc-700"}`}
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-center text-[8px] font-bold text-zinc-600">{["L", "M", "X", "J", "V", "S", "D"][index]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
            {[
              { label: "Disponibles", value: "24", accent: "text-emerald-300" },
              { label: "Carga media", value: "86%", accent: "text-blue-300" },
              { label: "Alertas", value: "03", accent: "text-amber-300" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/5 bg-zinc-900/70 p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-zinc-600">{item.label}</p>
                <p className={`mt-2 text-2xl font-black ${item.accent}`}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            ["Próxima sesión", "MD-2 · 10:00"],
            ["Último control", "Plantel completo"],
            ["Próximo partido", "Sábado · 15:30"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/5 bg-zinc-900/50 px-4 py-3">
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-zinc-600">{label}</p>
              <p className="mt-1.5 text-xs font-bold text-zinc-200">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PublicHome() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#07090d] text-white selection:bg-emerald-300 selection:text-zinc-950">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#07090d]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#inicio" aria-label="PerformancePitch - Inicio">
            <BrandMark />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {[
              ["Producto", "#producto"],
              ["Módulos", "#modulos"],
              ["Para clubes", "#clubes"],
              ["Seguridad", "#seguridad"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="text-sm font-semibold text-zinc-400 transition-colors hover:text-white">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/ingresar"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-300 px-4 text-sm font-black text-zinc-950 transition hover:bg-emerald-200 sm:px-5"
            >
              Ingresar <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((current) => !current)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 lg:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/[0.06] bg-[#090b10] px-5 py-4 lg:hidden" aria-label="Navegación móvil">
            {[
              ["Producto", "#producto"],
              ["Módulos", "#modulos"],
              ["Para clubes", "#clubes"],
              ["Seguridad", "#seguridad"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-3 text-sm font-semibold text-zinc-300 hover:bg-white/5"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="inicio" className="relative isolate overflow-hidden px-5 pb-24 pt-36 sm:px-8 sm:pb-32 sm:pt-44">
          <div className="absolute left-1/2 top-24 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/[0.07] blur-[120px]" />
          <div className="absolute right-[-180px] top-48 -z-10 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[100px]" />
          <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-emerald-300">
                <Sparkles size={13} /> Inteligencia deportiva para clubes
              </div>
              <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl xl:text-7xl">
                El rendimiento de tu club, <span className="text-emerald-300">conectado.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                Planificá, controlá y analizá toda la actividad deportiva desde una plataforma diseñada para transformar datos diarios en decisiones claras.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#producto"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-black text-zinc-950 transition hover:bg-zinc-200"
                >
                  Conocer la plataforma <ChevronRight size={16} />
                </a>
                <Link
                  to="/ingresar"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 text-sm font-bold text-white transition hover:bg-white/[0.08]"
                >
                  Ingresar a mi club
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
                {["Información centralizada", "Roles por área", "Datos separados por club"].map((item) => (
                  <span key={item} className="flex items-center gap-2 text-xs font-semibold text-zinc-500">
                    <Check size={14} className="text-emerald-300" /> {item}
                  </span>
                ))}
              </div>
            </div>
            <ProductPreview />
          </div>
        </section>

        <section id="producto" className="border-y border-white/[0.06] bg-white/[0.018] px-5 py-24 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-300">Una única fuente de verdad</p>
              <h2 className="mt-4 text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
                Menos información dispersa. Más tiempo para decidir.
              </h2>
              <p className="mt-5 text-base leading-7 text-zinc-400">
                PerformancePitch conecta la planificación con lo que realmente sucede en entrenamientos, partidos y controles de cada jugador.
              </p>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {benefits.map(({ icon: Icon, title, description }, index) => (
                <article key={title} className="group rounded-3xl border border-white/[0.07] bg-[#0b0e13] p-7 transition hover:-translate-y-1 hover:border-emerald-300/20">
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-300/10 text-emerald-300">
                      <Icon size={21} />
                    </div>
                    <span className="text-xs font-black text-zinc-700">0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-black text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-500">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="modulos" className="px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-300">El club en una plataforma</p>
                <h2 className="mt-4 text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">Cada área entiende el mismo partido.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-zinc-500">
                Información conectada entre planteles y profesionales, con permisos definidos para cada función.
              </p>
            </div>
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map(({ icon: Icon, title, description, color, surface }) => (
                <article key={title} className="rounded-3xl border border-white/[0.07] bg-zinc-900/40 p-6 transition hover:border-white/15 hover:bg-zinc-900/70">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${surface} ${color}`}>
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-6 text-base font-black text-white">{title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-zinc-500">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="clubes" className="px-5 pb-24 sm:px-8 sm:pb-32">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-br from-zinc-900 to-[#09110f]">
            <div className="grid gap-12 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-16">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-300">
                  <LockKeyhole size={23} />
                </div>
                <p className="mt-8 text-xs font-black uppercase tracking-[0.22em] text-emerald-300">Arquitectura multi-club</p>
                <h2 className="mt-4 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                  La identidad de tu club. Sus datos. Su espacio.
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400">
                  Cada club configura su escudo, colores, planteles, temporadas y equipo de trabajo dentro de un entorno independiente.
                </p>
              </div>

              <div id="seguridad" className="grid gap-3">
                {[
                  ["01", "Configuración propia", "Identidad, temporadas, planteles y preferencias del club."],
                  ["02", "Accesos por rol", "Cada profesional visualiza únicamente las áreas y acciones que necesita."],
                  ["03", "Información aislada", "Las consultas y operaciones respetan siempre la organización activa."],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-4 rounded-2xl border border-white/[0.06] bg-black/20 p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-[10px] font-black text-emerald-300">{number}</span>
                    <div>
                      <p className="text-sm font-black text-white">{title}</p>
                      <p className="mt-1.5 text-xs leading-5 text-zinc-500">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-white/[0.018] px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-zinc-600">Diseñado para trabajar en equipo</p>
                <h2 className="mt-3 text-2xl font-black tracking-[-0.035em] text-white sm:text-3xl">Un lenguaje común para todas las áreas.</h2>
              </div>
              <div className="flex max-w-2xl flex-wrap gap-2">
                {roles.map((role) => (
                  <span key={role} className="rounded-full border border-white/[0.08] bg-white/[0.035] px-4 py-2 text-xs font-bold text-zinc-300">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-300">
              <Zap size={25} />
            </div>
            <h2 className="mt-7 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">Tu club ya tiene los datos. Ahora puede conectarlos.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-500">
              Ingresá al espacio de tu organización y trabajá con la información deportiva en un solo lugar.
            </p>
            <Link
              to="/ingresar"
              className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-300 px-7 text-sm font-black text-zinc-950 transition hover:bg-emerald-200"
            >
              Ingresar a PerformancePitch <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <BrandMark compact />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-600">
            <span>Gestión deportiva para clubes</span>
            <span>© {new Date().getFullYear()} PerformancePitch</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
