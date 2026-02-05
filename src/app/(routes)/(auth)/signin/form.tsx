"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { SignInSchema, SignInValues } from "./validate";
import InputStartIcon from "../components/input-start-icon";
import InputPasswordContainer from "../components/input-password";
import { cn } from "@/lib/utils";
import { AtSign, MailIcon } from "lucide-react";

export default function SignInForm() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const form = useForm<SignInValues>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(data: SignInValues) {
    startTransition(async () => {
      const response = await signIn.email(data);

      if (response.error) {
        console.log("SIGN_IN:", response.error.message);
        toast.error(response.error.message);
      } else {
        router.push("/");
      }
    });
  }

  const getInputClassName = (fieldName: keyof SignInValues) =>
    cn(
      form.formState.errors[fieldName] &&
      "border-destructive/80 text-destructive focus-visible:border-destructive/80 focus-visible:ring-destructive/20",
    );

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6"
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-2">Adresse Email</FormLabel>
              <FormControl>
                <div className="relative group">
                  <MailIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 group-focus-within:text-primary transition-colors" />
                  <Input
                    type="email"
                    placeholder="nom@exemple.com"
                    className={cn(
                      "h-14 pl-14 pr-6 bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-2xl focus:bg-white/10 focus:ring-4 focus:ring-primary/10 transition-all font-bold",
                      getInputClassName("email")
                    )}
                    disabled={isPending}
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs font-bold text-red-400" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-2">Mot de passe</FormLabel>
              <FormControl>
                <div className="relative group">
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className={cn(
                      "h-14 px-6 bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-2xl focus:bg-white/10 focus:ring-4 focus:ring-primary/10 transition-all font-bold",
                      getInputClassName("password")
                    )}
                    disabled={isPending}
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs font-bold text-red-400" />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isPending}
          className="w-full h-14 bg-primary hover:bg-red-700 text-white font-black uppercase tracking-[0.15em] rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99] mt-4 border-none"
        >
          {isPending ? "Connexion..." : "Se connecter 🚀"}
        </Button>
      </form>
    </Form>
  );
}
