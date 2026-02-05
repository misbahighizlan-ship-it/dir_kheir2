import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { needs, participations } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Trash, LogOut } from "lucide-react";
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
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-5xl mx-auto space-y-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Mon Espace Dir-Khir</h1>
                    <p className="text-gray-500">Gérez vos demandes et vos engagements solidaires.</p>
                </header>

                <Tabs defaultValue="demandes" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-8">
                        <TabsTrigger value="demandes">Mes Demandes ({myNeeds.length})</TabsTrigger>
                        <TabsTrigger value="engagements">Mes Engagements ({myParticipations.length})</TabsTrigger>
                    </TabsList>

                    <TabsContent value="demandes">
                        {myNeeds.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-lg border border-dashed">
                                <p className="text-gray-500">Vous n'avez publié aucun besoin pour le moment.</p>
                                <Button asChild className="mt-4" variant="outline">
                                    <a href="/proposer-un-besoin">Publier un besoin</a>
                                </Button>
                            </div>
                        ) : (
                            <div className="grid gap-6">
                                {myNeeds.map((need: any) => (
                                    <Card key={need.id} className="overflow-hidden">
                                        <CardHeader className="bg-gray-50/50 pb-4">
                                            <div className="flex justify-between items-start">
                                                <div className="space-y-1">
                                                    <CardTitle>{need.titre}</CardTitle>
                                                    <div className="flex gap-2 text-sm text-gray-500">
                                                        <Badge variant="outline">{need.ville}</Badge>
                                                        <Badge variant="outline">{need.categorie}</Badge>
                                                        <span className="text-xs text-gray-400 self-center">
                                                            {new Date(need.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </div>
                                                <Badge variant={need.statut === "Ouvert" ? "default" : "secondary"}>
                                                    {need.statut}
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-4">
                                            <p className="text-sm text-gray-600 mb-4">{need.description}</p>
                                            <div className="text-sm font-medium text-amber-600">
                                                {need.participations.length} citoyen(s) participent
                                            </div>
                                        </CardContent>
                                        <CardFooter className="bg-gray-50/50 flex justify-end gap-2 py-3">
                                            {need.statut === "Ouvert" && (
                                                <form action={markNeedAsCompleted.bind(null, need.id)}>
                                                    <Button size="sm" variant="outline" className="text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200">
                                                        <Check className="w-4 h-4 mr-2" />
                                                        Marquer Résolu
                                                    </Button>
                                                </form>
                                            )}
                                            <form action={deleteNeed.bind(null, need.id)}>
                                                <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                                                    <Trash className="w-4 h-4 mr-2" />
                                                    Supprimer
                                                </Button>
                                            </form>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="engagements">
                        {myParticipations.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-lg border border-dashed">
                                <p className="text-gray-500">Vous ne participez à aucun besoin pour le moment.</p>
                                <Button asChild className="mt-4" variant="outline">
                                    <a href="/">Explorer les besoins</a>
                                </Button>
                            </div>
                        ) : (
                            <div className="grid gap-6">
                                {myParticipations.map((p: any) => (
                                    <Card key={p.id}>
                                        <CardHeader>
                                            <CardTitle>{p.need.titre}</CardTitle>
                                            <CardTitle className="text-sm font-normal text-muted-foreground">{p.need.ville} • {p.need.categorie}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm text-gray-600 mb-4">{p.need.description}</p>
                                            <div className="flex gap-4 items-center">
                                                {p.need.whatsapp && (
                                                    <WhatsAppButton
                                                        number={p.need.whatsapp}
                                                        label="Contacter le créateur"
                                                        message={`Bonjour, je souhaite aider pour votre besoin : ${p.need.titre}`}
                                                    />
                                                )}
                                            </div>
                                        </CardContent>
                                        <CardFooter className="justify-end">
                                            <form action={leaveNeed.bind(null, p.need.id)}>
                                                <Button size="sm" variant="outline" className="text-gray-500 hover:text-red-500">
                                                    <LogOut className="w-4 h-4 mr-2" />
                                                    Se désengager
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
