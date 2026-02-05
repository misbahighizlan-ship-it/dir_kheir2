"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createNeedSchema, CreateNeedValues } from "@/lib/validations/need";
import { createNeed } from "@/lib/actions/need-actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreateNeedPage() {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    const form = useForm<CreateNeedValues>({
        resolver: zodResolver(createNeedSchema),
        defaultValues: {
            title: "",
            description: "",
            whatsapp: "+212",
        },
    });

    function onSubmit(data: CreateNeedValues) {
        startTransition(async () => {
            const result = await createNeed(data);

            if (result.error) {
                toast.error(result.error);
            } else {
                toast.success("Besoin publié avec succès !");
                router.push("/");
            }
        });
    }

    return (
        <div className="min-h-screen bg-zellige py-12 px-4">
            <Card className="max-w-2xl mx-auto shadow-lg">
                <CardHeader className="bg-primary/5 border-b">
                    <CardTitle className="text-2xl text-primary">Proposer un besoin</CardTitle>
                    <CardDescription>
                        Partagez votre besoin avec la communauté. Soyez précis pour faciliter l'entraide.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Titre du besoin</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: Besoin de nettoyage rue Al Massira" {...field} disabled={isPending} />
                                        </FormControl>
                                        <FormDescription>Court et explicite (10-80 caractères).</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="city"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Ville</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isPending}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Sélectionner une ville" />
                                                    </SelectTrigger>
                                                </FormControl>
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
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="category"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Catégorie</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isPending}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Sélectionner une catégorie" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="Nettoyage">Nettoyage</SelectItem>
                                                    <SelectItem value="Aide Scolaire">Aide Scolaire</SelectItem>
                                                    <SelectItem value="Dons Urgents">Dons Urgents</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Description détaillée</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Décrivez les détails: lieu exact, matériel nécessaire, heure de rendez-vous..."
                                                className="min-h-[120px]"
                                                {...field}
                                                disabled={isPending}
                                            />
                                        </FormControl>
                                        <FormDescription>{field.value?.length || 0}/500 caractères.</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="whatsapp"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>WhatsApp (Optionnel)</FormLabel>
                                        <FormControl>
                                            <Input placeholder="+212600000000" {...field} disabled={isPending} />
                                        </FormControl>
                                        <FormDescription>Pour que les participants puissent vous contacter directement.</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 text-lg" disabled={isPending}>
                                {isPending ? "Publication en cours..." : "Publier le Besoin"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
