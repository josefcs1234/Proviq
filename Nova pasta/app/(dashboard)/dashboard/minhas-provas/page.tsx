import Link from "next/link";
import { getServerSession } from "next-auth";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function MinhasProvasPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any).id as string;
  const provas = await prisma.prova.findMany({
    where: { userId },
    include: { questoes: true },
    orderBy: { createdAt: "desc" }
  });

  if (!provas.length) {
    return (
      <EmptyState
        title="Você ainda não criou provas"
        description="Comece pela página Nova Prova e gere sua primeira avaliação com IA."
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {provas.map((prova) => (
        <Card key={prova.id}>
          <div className="mb-2 flex items-start justify-between">
            <h2 className="text-lg font-semibold">{prova.titulo}</h2>
            <Badge variant="blue">{prova.nivel}</Badge>
          </div>
          <p className="text-sm text-muted">{prova.tema} - {prova.disciplina}</p>
          <p className="mt-2 text-sm">{prova.questoes.length} questões</p>
          <Link href={`/dashboard/prova/${prova.id}`} className="mt-4 inline-block text-sm text-blue-600">
            Visualizar
          </Link>
        </Card>
      ))}
    </div>
  );
}
