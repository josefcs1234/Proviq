import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { prisma } from "@/lib/prisma";

export default async function BancoPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any).id as string;
  const plan = ((session?.user as any).plan ?? "FREE") as "FREE" | "PRO";

  if (plan === "FREE") {
    return (
      <EmptyState
        title="Banco de questões é exclusivo do Pro"
        description="Faça upgrade para salvar e reutilizar questões."
      />
    );
  }

  const questoes = await prisma.questao.findMany({
    where: { userId, salvaNobanco: true },
    orderBy: { createdAt: "desc" }
  });

  if (!questoes.length) {
    return <EmptyState title="Nenhuma questão salva" description="Salve questões na etapa de resultado da prova." />;
  }

  return (
    <div className="space-y-3">
      {questoes.map((q) => (
        <Card key={q.id}>
          <p className="font-medium">{q.enunciado}</p>
          <p className="mt-1 text-sm text-muted">{q.tipo}</p>
        </Card>
      ))}
    </div>
  );
}
