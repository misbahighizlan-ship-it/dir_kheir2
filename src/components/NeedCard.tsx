"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Tag, Users, Heart, MessageCircle } from "lucide-react"
import { participerAuBesoin } from "@/lib/actions/home-actions"
import { useTransition } from "react"
import { toast } from "sonner"
import { WhatsAppButton } from "./WhatsAppButton"

export function NeedCard({ need, session }: any) {
    const [isPending, startTransition] = useTransition()

    const handleParticiper = () => {
        startTransition(async () => {
            const result = await participerAuBesoin(need.id)
            if (result.error) {
                toast.error(result.error)
            } else {
                toast.success("Confirmation : Vous suivez maintenant ce besoin.")
            }
        })
    }

    return (
        <Card className="saas-card overflow-hidden group">
            <CardHeader className="p-5 pb-3">
                <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className="px-2 py-0 h-6 text-[10px] font-bold uppercase tracking-wider text-muted border-border bg-background">
                        <MapPin className="h-3 w-3 mr-1" />
                        {need.ville}
                    </Badge>
                    <Badge variant="outline" className="px-2 py-0 h-6 text-[10px] font-bold uppercase tracking-wider text-primary border-primary/20 bg-primary/5">
                        <Tag className="h-3 w-3 mr-1" />
                        {need.categorie}
                    </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-slate-800 leading-tight group-hover:text-primary transition-colors">
                    {need.titre}
                </CardTitle>
            </CardHeader>
            <CardContent className="px-5 py-0">
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 font-medium">
                    {need.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-400">
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-7 w-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center shadow-sm">
                                <Users className="h-3 w-3 text-slate-400" />
                            </div>
                        ))}
                    </div>
                    <span>{need.participationCount || 0} participants</span>
                </div>
            </CardContent>
            <CardFooter className="p-5 pt-6 mt-auto gap-3 flex flex-col sm:flex-row items-center justify-between">
                <Button
                    onClick={handleParticiper}
                    disabled={isPending || !session}
                    className="w-full sm:flex-1 h-12 bg-primary hover:bg-red-700 text-white font-black rounded-2xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50 border-none"
                >
                    {isPending ? "Traitement..." : session ? "Soutenir" : "Connecter"}
                </Button>
                {need.whatsapp && (
                    <WhatsAppButton
                        number={need.whatsapp}
                        label="WhatsApp"
                        className="w-full sm:w-auto px-6 h-12 rounded-2xl font-black"
                        message={`Salam! Je vous contacte via DirKhir pour : ${need.titre}`}
                    />
                )}
            </CardFooter>
        </Card>
    )
}
