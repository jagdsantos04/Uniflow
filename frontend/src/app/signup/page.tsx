"use client"

import { SignupForm } from "@/components/signup-form"
import { BookOpenCheck, CalendarDays, CheckCircle2 } from "lucide-react"

export default function SignupPage() {
  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[minmax(420px,0.9fr)_1.1fr]">
      <div className="flex flex-col px-6 py-7 sm:px-10 lg:px-16">
        <a href="/" aria-label="UniFlow - página inicial" className="flex w-fit items-center gap-2.5 font-semibold tracking-tight text-foreground">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm"><BookOpenCheck className="size-5" /></span>
          <span className="text-lg">UniFlow</span>
        </a>
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm"><SignupForm /></div>
        </div>
        <p className="text-center text-xs text-muted-foreground">© {new Date().getFullYear()} UniFlow · O teu espaço académico</p>
      </div>
      <aside className="relative hidden overflow-hidden bg-[radial-gradient(ellipse_at_top_right,oklch(0.65_0.12_166/.45),transparent_48%),linear-gradient(145deg,oklch(0.28_0.055_190),oklch(0.37_0.09_177))] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -bottom-36 -right-24 size-[34rem] rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -right-8 size-[24rem] rounded-full border border-white/10" />
        <div className="relative flex items-center gap-2 text-sm font-medium text-white/75"><span className="size-2 rounded-full bg-emerald-300" /> Menos dispersão. Mais foco.</div>
        <div className="relative max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.2em] text-emerald-200">A tua vida académica, organizada</p>
          <h2 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">Tudo o que precisas para manter o semestre em movimento.</h2>
          <p className="mt-6 max-w-md text-base leading-7 text-white/70">Reúne tarefas, trabalhos, testes e aulas num único espaço simples e intuitivo.</p>
          <div className="mt-10 flex flex-wrap gap-3 text-sm text-white/85"><span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2"><CheckCircle2 className="size-4 text-emerald-200" /> Tarefas organizadas</span><span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2"><CalendarDays className="size-4 text-emerald-200" /> Calendário integrado</span></div>
        </div>
        <p className="relative text-xs text-white/50">Planeia com clareza. Avança com confiança.</p>
      </aside>
    </div>
  )
}
