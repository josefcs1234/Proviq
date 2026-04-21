"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Stepper } from "@/components/ui/stepper";
import { UpgradeModal } from "@/components/ui/upgrade-modal";
import { useToast } from "@/components/ui/toast";
import type { ProvaGeradaPayload } from "@/types";

const disciplinas = ["Português", "Matemática", "História", "Geografia", "Ciências", "Física", "Química", "Biologia", "Inglês", "Filosofia", "Sociologia", "Outro"];

export default function NovaProvaPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const { push } = useToast();
  const [result, setResult] = useState<ProvaGeradaPayload | null>(null);
  const [form, setForm] = useState({
    tema: "",
    disciplina: "Português",
    nivelEscolar: "Ensino Médio",
    dificuldade: "MEDIO",
    quantidade: 10,
    tipo: "OBJETIVA",
    instrucoes: ""
  });

  async function gerar() {
    setLoading(true);
    setStep(1);
    const res = await fetch("/api/gerar-prova", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      if (res.status === 403) setUpgradeOpen(true);
      push(data.error ?? "Não foi possível gerar a prova. Tente novamente.", "error");
      setStep(0);
      return;
    }
    setResult(data);
    setStep(2);
    push("Prova gerada com sucesso.", "success");
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Criador de prova</h1>
      <Stepper steps={["Configurar", "Gerando", "Resultado"]} current={step} />
      {step === 0 ? (
        <Card className="space-y-4">
          <Input label="Tema ou assunto" placeholder="Ex: Fotossíntese" value={form.tema} onChange={(e) => setForm((p) => ({ ...p, tema: e.target.value }))} />
          <div className="grid gap-4 md:grid-cols-2">
            <Select label="Disciplina" options={disciplinas.map((d) => ({ value: d, label: d }))} value={form.disciplina} onChange={(e) => setForm((p) => ({ ...p, disciplina: e.target.value }))} />
            <Select label="Nível escolar" options={["Ensino Fundamental I", "Ensino Fundamental II", "Ensino Médio", "Ensino Superior", "Vestibular/Concurso"].map((n) => ({ value: n, label: n }))} value={form.nivelEscolar} onChange={(e) => setForm((p) => ({ ...p, nivelEscolar: e.target.value }))} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Select label="Dificuldade" options={[{ value: "FACIL", label: "Fácil" }, { value: "MEDIO", label: "Médio" }, { value: "DIFICIL", label: "Difícil" }]} value={form.dificuldade} onChange={(e) => setForm((p) => ({ ...p, dificuldade: e.target.value }))} />
            <Select label="Tipo de questões" options={[{ value: "OBJETIVA", label: "Objetiva" }, { value: "DISSERTATIVA", label: "Dissertativa (Pro)" }, { value: "MISTA", label: "Mista (Pro)" }]} value={form.tipo} onChange={(e) => setForm((p) => ({ ...p, tipo: e.target.value }))} />
          </div>
          <Slider label="Quantidade de questões" value={form.quantidade} max={30} onChange={(v) => setForm((p) => ({ ...p, quantidade: v }))} />
          <Input label="Instruções adicionais" placeholder="Opcional" value={form.instrucoes} onChange={(e) => setForm((p) => ({ ...p, instrucoes: e.target.value }))} />
          <Button loading={loading} onClick={gerar}>
            Gerar prova →
          </Button>
        </Card>
      ) : null}
      {step === 1 ? (
        <Card className="flex items-center gap-3">
          <Spinner />
          <p>{loading ? "Analisando o tema... Elaborando questões... Finalizando..." : "Cancelado."}</p>
        </Card>
      ) : null}
      {step === 2 && result ? (
        <Card>
          <h2 className="text-xl font-semibold">{result.titulo}</h2>
          <div className="mt-4 space-y-3">
            {result.questoes.map((q, i) => (
              <div key={i} className="rounded-xl border border-[var(--border)] p-4">
                <p className="font-medium">{i + 1}. {q.enunciado}</p>
                {q.tipo === "OBJETIVA" && q.alternativas ? (
                  <ul className="mt-2 space-y-1 text-sm">
                    {q.alternativas.map((alt) => (
                      <li key={alt.letra}>{alt.letra}) {alt.texto}{alt.correta ? " (correta)" : ""}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-stone-600">Gabarito sugerido: {q.gabarito}</p>
                )}
              </div>
            ))}
          </div>
        </Card>
      ) : null}
      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
    </div>
  );
}
