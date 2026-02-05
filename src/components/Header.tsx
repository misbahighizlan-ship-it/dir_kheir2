import Link from "next/link";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { LogOut } from "lucide-react";
import { signOut } from "@/lib/auth/client"; // We can't use client in server component directly for actions usually, but header can be client or mixed. making it client component is safer for interactivity.

export default async function Header() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                    <span className="text-2xl">🤝</span>
                    <span className="text-[#50C878]">Dir-Khir</span>
                </Link>
                <nav className="flex items-center gap-4 sm:gap-6">
                    <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                        Accueil
                    </Link>
                    <Link href="/proposer-un-besoin" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">
                        Proposer un besoin
                    </Link>
                    <Link href="/mon-espace" className="text-sm font-medium hover:text-primary transition-colors">
                        Mon Espace
                    </Link>
                </nav>
                <div className="flex items-center gap-2">
                    {!session ? (
                        <div className="flex gap-2">
                            <Button asChild variant="ghost" size="sm">
                                <Link href="/signin">Connexion</Link>
                            </Button>
                            <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
                                <Link href="/signup">S'inscrire</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground hidden md:inline-block">Salam, {session.user.name}</span>
                            <form action={async () => {
                                "use server";
                                // We need a server action or client side. For now let's just make a simple form that redirects to a signout route or use a client component for the button.
                                // Actually better to just use a Client Component wrapper.
                            }}>
                                <Link href="/api/auth/signout">
                                    <Button variant="ghost" size="icon" title="Se déconnecter">
                                        <LogOut className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
