"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Tag, Users } from "lucide-react"
import { participerAuBesoin } from "@/lib/actions/home-actions"
import { useTransition } from "react"
import { toast } from "sonner"

export function NeedCard({ need, session }: any) {
    const [isPending, startTransition] = useTransition()

    const handleParticiper = () => {
        startTransition(async () => {
            const result = await participerAuBesoin(need.id)
            if (result.error) {
                toast.error(result.error)
            } else {
                toast.success("Vous participez maintenant !")
            }
        })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="line-clamp-2">{need.titre}</CardTitle>
                <div className="flex gap-2">
                    <Badge variant="outline" className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {need.ville}
                    </Badge>
                    <Badge variant="secondary" className="flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        {need.categorie}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">
                    {need.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4" />
                    <span>🔥 {need.participationCount} citoyens aident</span>
                </div>
            </CardContent>
            <CardFooter>
                {session ? (
                    <Button onClick={handleParticiper} disabled={isPending} className="w-full bg-[#50C878] hover:bg-[#50C878]/90">
                        {isPending ? "..." : "Je participe"}
                    </Button>
                ) : (
                    <Button variant="outline" className="w-full">Se connecter</Button>
                )}
            </CardFooter>
        </Card>
    )
}