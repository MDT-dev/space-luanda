/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { LoaderPinwheel } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { toast } from "sonner"

// ✅ schema com Zod
const loginSchema = z.object({
  username: z.string().min(3, "Usuário é obrigatório"),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
})

type LoginForm = z.infer<typeof loginSchema>


export function AuthForm() {
  const router = useRouter()

  

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginForm) => {
    try {
      toast("Redirecionando para a página inicial.")
      router.push("/")
    } catch (err: any) {
      toast("Tente novamente mais tarde.")
    }
  }

  return (
    <div className={cn("grid gap-6")}>
      <Link
        href="/registar"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute right-4 top-4 md:right-8 md:top-8 text-xs lg:text-base"
        )}
      >
        Não tem uma conta? Criar conta
      </Link>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="relative mt-2 mb-8">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Bem vindo, bom te ver novamente!
            </span>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="username">Usuário</Label>
            <Input
              id="username"
              placeholder="seuusuario"
              {...register("username")}
              className="focus-visible:ring-green-900 border-green-600"
            />
            {errors.username && (
              <p className="text-red-500 text-xs">{errors.username.message}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              {...register("password")}
              className="focus-visible:ring-green-900 border-green-600"
            />
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password.message}</p>
            )}
          </div>

          <Link
            href="/esqueci-senha"
            className="text-sm text-accent-plum-600 hover:underline block text-right"
          >
            Esqueceu a senha?
          </Link>

          <Button
            type="submit"
            className="bg-green-600 hover:bg-green-700"
          >
            Login
          </Button>
        </div>
      </form>
    </div>
  )
}
