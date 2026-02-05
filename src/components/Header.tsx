import Link from "next/link";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { LogOut, HeartHandshake } from "lucide-react";

export default async function Header() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    return (
        <header className="sticky top-0 z-[100] w-full border-b border-white/10 bg-white/70 backdrop-blur-2xl">
            <div className="container mx-auto px-6 flex h-20 items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group transition-transform hover:scale-105">
                    <div className="w-10 h-10 rounded-2xl bg-red-600 flex items-center justify-center text-yellow-300 text-2xl shadow-lg shadow-red-600/20 group-hover:rotate-12 transition-all">
                        🤝
                    </div>
                    <div className="flex flex-col -space-y-1">
                        <span className="text-2xl font-black tracking-tighter text-red-600 group-hover:text-yellow-300 transition-colors">DirKhir</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-yellow-300 font-serif">Solidarité Maroc</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-black text-slate-600 hover:text-primary transition-colors uppercase tracking-widest px-2 py-1">
                        Accueil
                    </Link>
                    <Link href="/proposer-un-besoin" className="text-sm font-black text-slate-600 hover:text-primary transition-colors uppercase tracking-widest px-2 py-1">
                        Proposer
                    </Link>
                    <Link href="/mon-espace" className="text-sm font-black text-slate-600 hover:text-primary transition-colors uppercase tracking-widest px-2 py-1">
                        Mon Espace
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    {!session ? (
                        <div className="flex items-center gap-3">
                            <Button asChild variant="ghost" className="hidden sm:inline-flex text-xs font-black uppercase tracking-widest text-slate-500 hover:text-primary">
                                <Link href="/signin">Connexion</Link>
                            </Button>
                            <Button asChild className="bg-slate-900 hover:bg-black text-white px-6 h-11 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-slate-200 transition-all hover:-translate-y-0.5">
                                <Link href="/signup">S'inscrire</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link href="/mon-espace" className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 transition-all group">
                                <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-black text-xs shadow-md">
                                    {session.user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-xs font-black text-slate-700 group-hover:text-primary">{session.user.name.split(' ')[0]}</span>
                            </Link>
                            {/* Logout button (API route) */}
                            <Link href="/api/auth/signout">
                                <Button variant="ghost" size="icon" className="h-10 w-10 border border-slate-100 rounded-xl hover:bg-red-50 hover:text-red-500 transition-colors">
                                    <LogOut className="h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
