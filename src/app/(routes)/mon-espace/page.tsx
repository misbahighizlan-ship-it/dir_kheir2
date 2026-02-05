import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { needs, participations } from "@/db/schema/needs";
import { eq, desc } from "drizzle-orm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Trash, LogOut, Heart, MapPin, Tag } from "lucide-react";
import { markNeedAsCompleted, deleteNeed, leaveNeed } from "@/lib/actions/dashboard-actions";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default async function DashboardPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/signin");
    }

    // Fetch my created needs
    const myNeeds = await db.query.needs.findMany({
        where: eq(needs.userId, session.user.id),
        orderBy: [desc(needs.createdAt)],
        with: {
            participations: true,
        }
    });

    // Fetch needs I participate in
    const myParticipations = await db.query.participations.findMany({
        where: eq(participations.userId, session.user.id),
        with: {
            need: {
                with: {
                    user: true // owner
                }
            }
        }
    });

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6">
            <div className="max-w-6xl mx-auto">
                <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Salam, {session.user.name.split(' ')[0]} 👋</h1>
                        <p className="text-slate-500 font-medium">Gérez vos demandes d'aide et vos engagements solidaires.</p>
                    </div>
                    <Button asChild size="lg" className="bg-primary hover:bg-[#45b069] text-white font-black rounded-2xl shadow-lg shadow-primary/20">
                        <a href="/proposer-un-besoin">Lancer une initiative</a>
                    </Button>
                </header>

                <Tabs defaultValue="demandes" className="w-full">
                    <TabsList className="flex w-full overflow-hidden bg-slate-200/50 p-1.5 rounded-[2rem] h-16 mb-12 max-w-md">
                        <TabsTrigger value="demandes" className="flex-1 rounded-[1.5rem] data-[state=active]:bg-white data-[state=active]:shadow-xl transition-all font-black text-slate-500 data-[state=active]:text-slate-900 border-none">
                            Mes Demandes ({myNeeds.length})
                        </TabsTrigger>
                        <TabsTrigger value="engagements" className="flex-1 rounded-[1.5rem] data-[state=active]:bg-white data-[state=active]:shadow-xl transition-all font-black text-slate-500 data-[state=active]:text-slate-900 border-none">
                            Engagements ({myParticipations.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="demandes" className="space-y-6">
                        {myNeeds.length === 0 ? (
                            <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-slate-100 flex flex-col items-center">
                                <p className="text-slate-400 font-bold mb-6">Vous n'avez publié aucun besoin pour le moment.</p>
                                <Button asChild variant="outline" className="rounded-2xl border-2 font-black h-12 px-8">
                                    <a href="/proposer-un-besoin">Publier mon premier besoin</a>
                                </Button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {myNeeds.map((need: any) => (
                                    <Card key={need.id} className="rounded-[2.5rem] border-2 border-slate-100 overflow-hidden shadow-sm flex flex-col">
                                        <CardHeader className="bg-slate-50/50 p-6 flex flex-col gap-4">
                                            <div className="flex justify-between items-start">
                                                <Badge variant={need.statut === "Ouvert" ? "default" : "secondary"} className="rounded-full px-3">
                                                    {need.statut}
                                                </Badge>
                                                <span className="text-[10px] font-black uppercase text-slate-400">
                                                    {new Date(need.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <CardTitle className="text-xl font-black text-slate-800 leading-tight">{need.titre}</CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-6 flex-grow">
                                            <p className="text-sm text-slate-600 mb-6 font-medium leading-relaxed">{need.description}</p>
                                            <div className="flex gap-2">
                                                <Badge variant="outline" className="rounded-full bg-white text-[10px] uppercase font-bold text-slate-500 border-slate-200">
                                                    <MapPin className="w-3 h-3 mr-1 text-[#D2691E]" /> {need.ville}
                                                </Badge>
                                                <Badge variant="outline" className="rounded-full bg-white text-[10px] uppercase font-bold text-primary border-primary/20">
                                                    <Tag className="w-3 h-3 mr-1" /> {need.categorie}
                                                </Badge>
                                            </div>
                                        </CardContent>
                                        <CardFooter className="p-6 pt-0 border-t border-slate-50 mt-auto grid grid-cols-2 gap-3 pb-6">
                                            {need.statut === "Ouvert" ? (
                                                <form action={async (formData) => { "use server"; await markNeedAsCompleted(need.id); }} className="w-full">
                                                    <Button size="sm" className="w-full h-11 bg-primary hover:bg-red-700 text-white font-black rounded-2xl shadow-lg shadow-primary/10 transition-all active:scale-95">
                                                        <Check className="w-4 h-4 mr-2" />
                                                        Résolu
                                                    </Button>
                                                </form>
                                            ) : (
                                                <div className="bg-secondary/10 flex items-center justify-center rounded-2xl h-11 text-secondary text-xs font-black uppercase border border-secondary/20">Fermé</div>
                                            )}
                                            <form action={async (formData) => { "use server"; await deleteNeed(need.id); }} className="w-full">
                                                <Button size="sm" variant="ghost" className="w-full h-11 text-slate-400 hover:text-red-500 hover:bg-red-50 font-black rounded-2xl transition-all">
                                                    <Trash className="w-4 h-4" />
                                                </Button>
                                            </form>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="engagements" className="space-y-6">
                        {myParticipations.length === 0 ? (
                            <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-slate-100 flex flex-col items-center">
                                <p className="text-slate-400 font-bold mb-6">Vous ne participez à aucun besoin pour le moment.</p>
                                <Button asChild variant="outline" className="rounded-2xl border-2 font-black h-12 px-8 hover:bg-slate-50">
                                    <a href="/">Explorer les actions</a>
                                </Button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {myParticipations.map((p: any) => (
                                    <Card key={p.id} className="rounded-[2.5rem] border-2 border-slate-100 overflow-hidden shadow-sm flex flex-col hover:border-secondary/30 transition-all">
                                        <CardHeader className="bg-slate-50/50 p-6 flex flex-col gap-4">
                                            <CardTitle className="text-xl font-black text-slate-800 leading-tight">{p.need.titre}</CardTitle>
                                            <div className="flex gap-2">
                                                <Badge variant="outline" className="rounded-full bg-white text-[10px] uppercase font-bold text-slate-500 border-slate-200">
                                                    <MapPin className="w-3 h-3 mr-1 text-primary" /> {p.need.ville}
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-6 flex-grow">
                                            <p className="text-sm text-slate-600 mb-6 font-medium leading-relaxed italic border-l-4 border-secondary pl-4 bg-secondary/5 py-2 rounded-r-xl">
                                                "{p.need.description}"
                                            </p>
                                            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Créateur: <span className="text-slate-600 font-black">{p.need.user.name}</span></div>
                                        </CardContent>
                                        <CardFooter className="p-6 pt-0 mt-auto grid grid-cols-2 gap-3">
                                            {p.need.whatsapp ? (
                                                <WhatsAppButton
                                                    number={p.need.whatsapp}
                                                    label="Contact"
                                                    className="rounded-2xl h-11 font-black bg-[#25D366] hover:bg-[#128C7E]"
                                                    message={`Bonjour ${p.need.user.name}, je souhaite aider pour votre besoin : ${p.need.titre}`}
                                                />
                                            ) : (
                                                <div className="bg-slate-100 flex items-center justify-center rounded-2xl h-11 text-slate-400 text-[10px] font-black uppercase">Pas de WhatsApp</div>
                                            )}
                                            <form action={async (formData) => { "use server"; await leaveNeed(p.need.id); }} className="w-full">
                                                <Button size="sm" variant="outline" className="w-full h-11 text-slate-500 hover:text-red-500 rounded-2xl font-black border-2 border-slate-100 transition-all active:scale-95">
                                                    <LogOut className="w-4 h-4 mr-2" />
                                                    Quitter
                                                </Button>
                                            </form>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
