
"use client";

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
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTasks } from "@/context/TasksContext";
import { toast } from "./ui/toast";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();
  const { login } = useTasks();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const user = await login(email, password);

    if (user === null) {
      setError("Email ou password incorretos.");
      toast.add({
        title: "Email ou password incorretos",
        description: 'Crie conta primeiro.'
      })
      return;
    }

    router.push(`/${user.id}/dashboard`);
  };

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Entra no teu espaço</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Continua a organizar a tua vida académica.
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="nome@exemplo.pt"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>

        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>

          </div>

          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>

        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        <Field>
          <Button type="submit" className="cursor-pointer bg-teal-700 text-white">Entrar</Button>
        </Field>

        <FieldSeparator>Ou</FieldSeparator>

        <Field>
          <Button variant="outline" type="button" disabled>
            GitHub (brevemente)
          </Button>

          <FieldDescription className="text-center">
            Ainda não tens conta?{" "}
            <a href="/signup" className="cursor-pointer underline underline-offset-4">
              Criar conta
            </a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
