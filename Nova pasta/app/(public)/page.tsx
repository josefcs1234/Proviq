import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <header className="border-b border-[var(--border)] bg-white/80 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Logo />
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm">
              Entrar
            </Link>
            <Link href="/cadastro">
              <Button size="sm">Criar conta grátis</Button>
            </Link>
          </div>
        </div>
      </header>
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h1 className="font-serif text-5xl">Crie provas com IA em segundos</h1>
          <p className="mt-4 max-w-xl text-stone-600">
            Plataforma para professores e estudantes brasileiros com geração automática de questões, gabarito e compartilhamento.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/cadastro">
              <Button size="lg">Começar grátis</Button>
            </Link>
            <Link href="/dashboard/plano">
              <Button variant="ghost" size="lg">
                Ver plano Pro
              </Button>
            </Link>
          </div>
        </div>
        <Card>
          <h2 className="text-xl font-semibold">Plano Pro - R$24,99/mês</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone-700">
            <li>Provas ilimitadas</li>
            <li>Questões dissertativas e mistas</li>
            <li>Exportação PDF e link público</li>
            <li>Banco de questões + gabarito automático</li>
          </ul>
        </Card>
      </section>
    </div>
  );
}
