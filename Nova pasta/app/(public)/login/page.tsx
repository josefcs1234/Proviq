"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    await signIn("credentials", { email, password, callbackUrl: "/dashboard" });
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <form className="space-y-3" onSubmit={onSubmit}>
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Senha" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button loading={loading} className="w-full">
            Entrar
          </Button>
        </form>
        <div className="my-4 text-center text-xs text-muted">ou</div>
        <Button variant="ghost" className="w-full" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
          Continuar com Google
        </Button>
        <div className="mt-4 text-center text-sm">
          Não tem conta?{" "}
          <Link href="/cadastro" className="text-blue-600">
            Criar conta grátis
          </Link>
        </div>
      </Card>
    </div>
  );
}
