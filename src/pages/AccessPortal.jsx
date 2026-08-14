import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  Shield,
  Smartphone,
  UserRound,
  UsersRound,
} from "lucide-react";

const staffFeatures = ["Gestión por áreas y planteles", "Paneles, planificación e informes", "Permisos definidos por el club"];
const playerFeatures = ["Wellness y RPE", "Tareas y seguimiento individual", "Acceso mediante invitación del club"];

export default function AccessPortal() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#07090d] text-white">
      <div className="absolute left-1/2 top-[-240px] h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.08] blur-[120px]" />
      <header className="relative z-10 border-b border-white/[0.06]">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3" aria-label="Volver a PerformancePitch">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl border border-emerald-300/20 bg-emerald-300/10">
              <span className="text-xs font-black tracking-[-0.08em] text-emerald-300">PP</span>
              <span className="absolute bottom-1.5 left-2 right-2 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
            </div>
            <div>
              <p className="text-[15px] font-black tracking-[-0.03em]">Performance<span className="text-emerald-300">Pitch</span></p>
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-zinc-600">Acceso seguro</p>
            </div>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 transition hover:text-white">
            <ArrowLeft size={14} /> Volver al inicio
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center px-5 py-14 sm:px-8 sm:py-20">
        <div className="w-full">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-emerald-300">
              <Shield size={22} />
            </div>
            <h1 className="mt-6 text-3xl font-black tracking-[-0.04em] sm:text-5xl">Ingresá al espacio de tu club</h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
              Elegí el tipo de acceso asignado por tu organización. Tus permisos y planteles se cargarán automáticamente al ingresar.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-4 lg:grid-cols-2">
            <article className="group relative overflow-hidden rounded-[28px] border border-emerald-300/20 bg-gradient-to-br from-emerald-300/[0.09] to-zinc-900/60 p-7 sm:p-8">
              <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-emerald-300/[0.08] blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/10 text-emerald-300">
                    <UsersRound size={23} />
                  </div>
                  <span className="rounded-full bg-emerald-300/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-emerald-300">Disponible</span>
                </div>
                <p className="mt-8 text-xs font-black uppercase tracking-[0.18em] text-emerald-300">Staff</p>
                <h2 className="mt-2 text-2xl font-black tracking-[-0.03em]">Cuerpo técnico y profesionales</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  Para entrenadores, preparadores físicos, médicos, nutricionistas, analistas y dirigentes.
                </p>
                <div className="mt-6 space-y-3">
                  {staffFeatures.map((feature) => (
                    <p key={feature} className="flex items-center gap-2.5 text-xs font-semibold text-zinc-400">
                      <Check size={14} className="text-emerald-300" /> {feature}
                    </p>
                  ))}
                </div>
                <Link
                  to="/login"
                  className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-300 text-sm font-black text-zinc-950 transition hover:bg-emerald-200"
                >
                  Ingresar como staff <ArrowRight size={16} />
                </Link>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-zinc-900/45 p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-400/10 text-blue-300">
                  <UserRound size={23} />
                </div>
                <span className="rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-zinc-500">Acceso del club</span>
              </div>
              <p className="mt-8 text-xs font-black uppercase tracking-[0.18em] text-blue-300">Jugadores</p>
              <h2 className="mt-2 text-2xl font-black tracking-[-0.03em]">Portal personal del jugador</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                El ingreso se realiza desde el enlace privado de activación o acceso que comparte cada club con su plantel.
              </p>
              <div className="mt-6 space-y-3">
                {playerFeatures.map((feature) => (
                  <p key={feature} className="flex items-center gap-2.5 text-xs font-semibold text-zinc-400">
                    <Check size={14} className="text-blue-300" /> {feature}
                  </p>
                ))}
              </div>
              <div className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 text-center text-xs font-bold text-zinc-400">
                <Smartphone size={15} className="shrink-0 text-blue-300" />
                Usá el enlace enviado por tu club
              </div>
            </article>
          </div>

          <div className="mx-auto mt-5 flex max-w-4xl flex-col items-start justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Building2 size={18} className="text-zinc-500" />
              <div>
                <p className="text-xs font-bold text-zinc-300">¿Trabajás con más de un club?</p>
                <p className="mt-0.5 text-[11px] text-zinc-600">Después de ingresar podrás seleccionar la organización con la que querés trabajar.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.14em] text-zinc-600">
              <BarChart3 size={14} /> PerformancePitch
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
