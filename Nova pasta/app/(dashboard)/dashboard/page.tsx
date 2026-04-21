import Link from "next/link";
import { getServerSession } from "next-auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { authOptions } from "@/lib/auth";
import { provasNoMes } from "@/lib/plan-limits";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id as string;
  const plan = ((session?.user as any)?.plan ?? "FREE") as "FREE" | "PRO";
  const usadas = await provasNoMes(userId);
  const totalQuestoes = await prisma.questao.count({ where: { userId } });
  const ultimas = await prisma.prova.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 5 });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Bom dia, {session?.user?.name ?? "Professor(a)"}! 👋</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-muted">Provas no mês</p>
          <p className="text-2xl font-semibold">{plan === "FREE" ? `${usadas} / 3` : usadas}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Total de questões</p>
          <p className="text-2xl font-semibold">{totalQuestoes}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Plano atual</p>
          <Badge variant={plan === "PRO" ? "purple" : "green"}>{plan}</Badge>
        </Card>
      </div>
      {plan === "FREE" ? (
        <Card className="flex items-center justify-between">
          <p>Você usou {usadas} de 3 provas neste mês. Faça upgrade para ilimitado.</p>
          <Link href="/dashboard/plano">
            <Button>Ver planos</Button>
          </Link>
        </Card>
      ) : null}
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Últimas provas</h2>
          <Link href="/dashboard/nova-prova">
            <Button size="sm">Criar nova prova</Button>
          </Link>
        </div>
        <ul className="space-y-2 text-sm">
          {ultimas.map((p) => (
            <li key={p.id} className="rounded-lg border border-[var(--border)] p-3">
              <Link href={`/dashboard/prova/${p.id}`}>{p.titulo}</Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
