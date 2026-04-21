import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default async function PlanoPage() {
  const session = await getServerSession(authOptions);
  const plan = ((session?.user as any).plan ?? "FREE") as "FREE" | "PRO";

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Meu plano</h1>
      <Card>
        <p className="text-sm text-muted">Plano atual</p>
        <p className="text-2xl font-semibold">{plan === "PRO" ? "Pro" : "Grátis"}</p>
      </Card>
      {plan === "FREE" ? (
        <form action="/api/checkout" method="POST">
          <Card>
            <h2 className="text-lg font-semibold">Plano Pro - R$24,99/mês</h2>
            <p className="mt-2 text-sm text-muted">
              Provas ilimitadas, PDF, banco de questões, dissertativas, link para alunos e gabarito automático.
            </p>
            <Button className="mt-4" type="submit">
              Assinar por R$24,99/mês
            </Button>
          </Card>
        </form>
      ) : (
        <form action="/api/checkout" method="GET">
          <Button>Gerenciar assinatura</Button>
        </form>
      )}
    </div>
  );
}
