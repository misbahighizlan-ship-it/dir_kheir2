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
import { signUp } from "@/lib/auth/client";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { SignUpSchema, SignUpValues } from "./validate";
import InputStartIcon from "../components/input-start-icon";
import InputPasswordContainer from "../components/input-password";
import { cn } from "@/lib/utils";
import { AtSign, MailIcon, UserIcon } from "lucide-react";
import { GenderRadioGroup } from "../components/gender-radio-group";

export default function SignUpForm() {
  const [isPending, startTransition] = useTransition();
  const form = useForm<SignUpValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      gender: false
    },
  });

  function onSubmit(data: SignUpValues) {
    startTransition(async () => {
      console.log("submit data:", data);
      const response = await signUp.email(data);

      if (response.error) {
        console.log("SIGN_UP:", response.error.status);
        toast.error(response.error.message);
      } else {
        redirect("/");
      }
    });
  }

  const getInputClassName = (fieldName: keyof SignUpValues) =>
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
          name="name"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-2">Nom complet</FormLabel>
              <FormControl>
                <div className="relative group">
                  <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 group-focus-within:text-primary transition-colors" />
                  <Input
                    placeholder="Mohammed Benjelloun"
                    className={cn(
                      "h-14 pl-14 pr-6 bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-2xl focus:bg-white/10 focus:ring-4 focus:ring-primary/10 transition-all font-bold",
                      getInputClassName("name")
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-2">Mot de passe</FormLabel>
                <FormControl>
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
                </FormControl>
                <FormMessage className="text-xs font-bold text-red-400" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-2">Confirmation</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className={cn(
                      "h-14 px-6 bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-2xl focus:bg-white/10 focus:ring-4 focus:ring-primary/10 transition-all font-bold",
                      getInputClassName("confirmPassword")
                    )}
                    disabled={isPending}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs font-bold text-red-400" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="gender"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-2">Sexe</FormLabel>
              <FormControl>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-2 px-6 h-14 flex items-center justify-center">
                  <GenderRadioGroup
                    value={field.value}
                    onChange={field.onChange}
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
          {isPending ? "Création..." : "Créer mon compte ✨"}
        </Button>
      </form>
    </Form>
  );
}
