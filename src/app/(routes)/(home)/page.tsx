"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createNeedSchema, type CreateNeedInput } from "@/lib/validations/need"
import { createNeed } from "@/lib/actions/need-actions"
import { useTransition } from "react"
import { toast } from "sonner"

export default function ProposerBesoinPage() {
  const [isPending, startTransition] = useTransition()

  const form = useForm<CreateNeedInput>({
    resolver: zodResolver(createNeedSchema),
    defaultValues: {
      titre: "",
      description: "",
      whatsapp: "+212",
    },
  })

  function onSubmit(data: CreateNeedInput) {
    startTransition(async () => {
      try {
        await createNeed(data)
        toast.success("Besoin créé !")
      } catch (error) {
        toast.error("Erreur")
      }
    })
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Proposer un besoin</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField control={form.control} name="titre" render={({ field }) => (
                <FormItem>
                  <FormLabel>Titre</FormLabel>
                  <FormControl><Input placeholder="Ex: Nettoyage..." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl><Textarea placeholder="Détails..." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="ville" render={({ field }) => (
                <FormItem>
                  <FormLabel>Ville</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Ville" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="Casablanca">Casablanca</SelectItem>
                      <SelectItem value="Marrakech">Marrakech</SelectItem>
                      <SelectItem value="Agadir">Agadir</SelectItem>
                      <SelectItem value="Rabat">Rabat</SelectItem>
                      <SelectItem value="Tanger">Tanger</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="categorie" render={({ field }) => (
                <FormItem>
                  <FormLabel>Catégorie</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Catégorie" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="Nettoyage">Nettoyage</SelectItem>
                      <SelectItem value="Aide Scolaire">Aide Scolaire</SelectItem>
                      <SelectItem value="Dons Urgents">Dons Urgents</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="whatsapp" render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp</FormLabel>
                  <FormControl><Input placeholder="+212612345678" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <Button type="submit" disabled={isPending} className="w-full bg-[#50C878]">
                {isPending ? "..." : "Publier"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}