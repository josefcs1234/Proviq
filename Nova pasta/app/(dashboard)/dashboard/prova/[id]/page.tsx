import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

export default async function ProvaDetalhePage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any).id as string;
  const prova = await prisma.prova.findFirst({
    where: { id: params.id, userId },
    include: { questoes: true }
  });
  if (!prova) notFound();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{prova.titulo}</h1>
      <div className="flex gap-2">
        <Button variant="ghost">Ver como aluno</Button>
        <Button>Ver como professor</Button>
      </div>
      {prova.questoes.map((q, index) => (
        <Card key={q.id}>
          <p className="font-medium">{index + 1}. {q.enunciado}</p>
          {q.gabarito ? <p className="mt-2 text-sm text-muted">Gabarito: {q.gabarito}</p> : null}
        </Card>
      ))}
    </div>
  );
}
