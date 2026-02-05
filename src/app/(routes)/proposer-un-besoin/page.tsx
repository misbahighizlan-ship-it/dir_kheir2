"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createNeedSchema, CreateNeedInput } from "@/lib/validations/need";
import { createNeed } from "@/lib/actions/need-actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartHandshake, MapPin, Tag, Phone, Info, ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function CreateNeedPage() {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    const form = useForm<CreateNeedInput>({
        resolver: zodResolver(createNeedSchema),
        defaultValues: {
            titre: "",
            description: "",
            whatsapp: "+212",
        },
    });

    function onSubmit(data: CreateNeedInput) {
        startTransition(async () => {
            try {
                const result = await createNeed(data) as any;
                if (result?.error) {
                    toast.error(result.error);
                } else {
                    toast.success("Publication réussie !");
                    router.push("/");
                }
            } catch (err: any) {
                toast.error("Une erreur est survenue.");
            }
        });
    }

    return (
        <div className="min-h-screen bg-[#fafafa] relative overflow-hidden">
            {/* Background Decorative Pattern */}
            <div className="absolute inset-0 bg-zellige opacity-[0.03] pointer-events-none" />

            <div className="container mx-auto px-6 pt-32 pb-24 relative z-10">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary font-black uppercase tracking-widest text-xs mb-12 transition-colors group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Retour à l'accueil
                </Link>

                <div className="max-w-4xl mx-auto grid lg:grid-cols-5 gap-12 items-start">
                    {/* Left Column: Context & Info */}
                    <div className="lg:col-span-2 space-y-10 py-6">
                        <div className="space-y-6">
                            <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center text-3xl shadow-xl shadow-primary/20 rotate-3 animate-bounce">
                                🤝
                            </div>
                            <h1 className="text-5xl font-black text-slate-900 leading-[0.9] tracking-tighter">
                                Lancez votre <span className="text-primary italic">initiative</span> locale.
                            </h1>
                            <p className="text-lg text-slate-500 font-medium leading-relaxed">
                                Que ce soit pour un nettoyage, une aide scolaire ou un don de sang, mobilisez le Maroc solidaire en quelques clics.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {[
                                { icon: Info, text: "Soyez précis dans la description.", color: "text-blue-500" },
                                { icon: MapPin, text: "Choisissez la ville la plus proche.", color: "text-primary" },
                                { icon: Phone, text: "Le WhatsApp facilite le contact direct.", color: "text-[#25D366]" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-secondary transition-all">
                                    <div className={`w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center ${item.color}`}>
                                        <item.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-bold text-slate-700">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Form Card */}
                    <div className="lg:col-span-3">
                        <Card className="rounded-[3rem] border-none shadow-2xl shadow-slate-200/50 overflow-hidden bg-white">
                            <CardHeader className="p-10 pb-4 bg-slate-50/50 border-b border-slate-100">
                                <CardTitle className="text-2xl font-black text-slate-800">Détails de l'action</CardTitle>
                                <CardDescription className="font-medium text-slate-400">Remplissez le formulaire pour publier votre besoin.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-10">
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                        <FormField
                                            control={form.control}
                                            name="titre"
                                            render={({ field }) => (
                                                <FormItem className="space-y-3">
                                                    <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Titre de l'action</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Ex: Distribution de paniers Ramadan"
                                                            className="h-14 border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all rounded-2xl text-lg font-bold"
                                                            {...field}
                                                            disabled={isPending}
                                                        />
                                                    </FormControl>
                                                    <FormMessage className="text-xs font-bold text-primary" />
                                                </FormItem>
                                            )}
                                        />

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField
                                                control={form.control}
                                                name="ville"
                                                render={({ field }) => (
                                                    <FormItem className="space-y-3">
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2 flex items-center gap-2">
                                                            <MapPin className="w-3 h-3 text-primary" /> Ville
                                                        </FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isPending}>
                                                            <FormControl>
                                                                <SelectTrigger className="h-14 border-slate-100 bg-slate-50/50 rounded-2xl font-bold text-slate-700">
                                                                    <SelectValue placeholder="Choisir la ville" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent className="rounded-2xl border-slate-100 shadow-2xl font-bold p-2 text-slate-700">
                                                                <SelectItem value="Casablanca">Casablanca</SelectItem>
                                                                <SelectItem value="Marrakech">Marrakech</SelectItem>
                                                                <SelectItem value="Agadir">Agadir</SelectItem>
                                                                <SelectItem value="Rabat">Rabat</SelectItem>
                                                                <SelectItem value="Tanger">Tanger</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage className="text-xs font-bold text-primary" />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name="categorie"
                                                render={({ field }) => (
                                                    <FormItem className="space-y-3">
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2 flex items-center gap-2">
                                                            <Tag className="w-3 h-3 text-secondary" /> Catégorie
                                                        </FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isPending}>
                                                            <FormControl>
                                                                <SelectTrigger className="h-14 border-slate-100 bg-slate-50/50 rounded-2xl font-bold text-slate-700">
                                                                    <SelectValue placeholder="Type d'aide" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent className="rounded-2xl border-slate-100 shadow-2xl font-bold p-2 text-slate-700">
                                                                <SelectItem value="Nettoyage">Nettoyage & Environnement</SelectItem>
                                                                <SelectItem value="Aide Scolaire">Soutien Scolaire</SelectItem>
                                                                <SelectItem value="Dons Urgents">Dons & Iftar</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage className="text-xs font-bold text-primary" />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <FormField
                                            control={form.control}
                                            name="description"
                                            render={({ field }) => (
                                                <FormItem className="space-y-3">
                                                    <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Description du projet</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Expliquez votre initiative, le lieu exact et comment aider..."
                                                            className="min-h-[160px] border-slate-100 bg-slate-50/50 focus:bg-white transition-all rounded-3xl py-5 px-6 text-lg font-medium leading-relaxed"
                                                            {...field}
                                                            disabled={isPending}
                                                        />
                                                    </FormControl>
                                                    <FormMessage className="text-xs font-bold text-primary" />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="whatsapp"
                                            render={({ field }) => (
                                                <FormItem className="space-y-3">
                                                    <FormLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2 flex items-center gap-2">
                                                        <div className="w-4 h-4 rounded-full bg-[#25D366] flex items-center justify-center text-[10px] text-white">
                                                            <MessageCircle className="w-2.5 h-2.5 fill-current" />
                                                        </div>
                                                        Numéro de contact (WhatsApp)
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="+212 6..."
                                                            className="h-14 border-slate-100 bg-slate-50/50 focus:bg-white transition-all rounded-2xl text-lg font-bold"
                                                            {...field}
                                                            disabled={isPending}
                                                        />
                                                    </FormControl>
                                                    <FormMessage className="text-xs font-bold text-primary" />
                                                </FormItem>
                                            )}
                                        />

                                        <Button
                                            type="submit"
                                            className="w-full bg-primary hover:bg-red-700 text-white font-black h-16 rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99] text-lg uppercase tracking-widest mt-4"
                                            disabled={isPending}
                                        >
                                            {isPending ? (
                                                <div className="flex items-center gap-3">
                                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    Publication...
                                                </div>
                                            ) : "Lancer l'action solidaire 🇲🇦"}
                                        </Button>
                                    </form>
                                </Form>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
