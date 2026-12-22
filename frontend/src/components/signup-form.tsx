
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useTasks } from "@/context/TasksContext";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const { users, addUser } = useTasks();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("A password deve ter pelo menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("As passwords não coincidem.");
      return;
    }

    if (users.some((user) => user.email.toLowerCase() === email.trim().toLowerCase())) {
      setError("Este email já está registado.");
      return;
    }

    await addUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    });

    router.push("/login");
  };

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Cria a tua conta</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Começa a organizar o teu semestre num só lugar.
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="name">Nome completo</FieldLabel>
          <Input
            id="name"
            type="text"
            placeholder="O teu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="bg-background"
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="nome@exemplo.pt"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-background"
          />
          <FieldDescription>
            Usaremos este endereço para identificar a tua conta.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Palavra-passe</FieldLabel>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            className="bg-background"
          />
          <FieldDescription>
            Utiliza pelo menos 8 caracteres.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="confirm-password">
            Confirmar palavra-passe
          </FieldLabel>
          <Input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="bg-background"
          />
          <FieldDescription>
            Introduz novamente a tua palavra-passe.
          </FieldDescription>
        </Field>

        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        <Field>
          <Button type="submit" className="cursor-pointer bg-teal-700 text-white">Criar conta</Button>
        </Field>

        <FieldSeparator>Ou</FieldSeparator>

        <Field>
          <Button variant="outline" type="button" disabled>
            GitHub (brevemente)
          </Button>

          <FieldDescription className="px-6 text-center">
            Já tens conta?{" "}
            <a href="/login" className="underline underline-offset-4">
              Iniciar sessão
            </a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
