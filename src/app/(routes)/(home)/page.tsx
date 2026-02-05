import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { FilterBar } from "@/components/FilterBar";
import { NeedCard } from "@/components/NeedCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { db } from "@/db";
import { needs } from "@/db/schema/needs";
import { desc, eq, and } from "drizzle-orm";
import { MapPin, Sparkles, Heart, Users, ArrowRight, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const params = await searchParams;
  const cityFilter = typeof params.city === "string" ? params.city : undefined;
  const categoryFilter = typeof params.category === "string" ? params.category : undefined;

  // Build query
  const needsData = await db.query.needs.findMany({
    where: (needs, { eq, and }) => {
      const conditions = [];
      if (cityFilter && cityFilter !== "_all") {
        conditions.push(eq(needs.ville, cityFilter as any));
      }
      if (categoryFilter && categoryFilter !== "_all") {
        conditions.push(eq(needs.categorie, categoryFilter as any));
      }
      return and(...conditions);
    },
    with: {
      participations: true,
    },
    orderBy: [desc(needs.createdAt)],
  });

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col">
      {/* Dynamic Moroccan Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-slate-950">
        {/* Background Image Layer with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/Moroccan typography Map.jpg"
            alt="Morocco Map Typography"
            className="w-full h-full object-cover opacity-20 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        {/* Moroccan Decorative Arch (SVG) */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none hidden lg:block">
          <svg viewBox="0 0 100 200" className="h-full w-full">
            <path d="M100 0 L100 200 L0 200 C30 150 70 50 100 0" fill="#C8102E" />
          </svg>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 py-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20 text-secondary animate-in fade-in slide-in-from-left duration-1000">
              <Zap className="w-4 h-4 fill-secondary" />
              <span className="text-xs font-black uppercase tracking-[0.2em]">Platforme d'Entraide N°1</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter animate-in fade-in slide-in-from-bottom duration-700">
              Dir al khir. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">Partout.</span>
            </h1>

            <p className="text-xl text-slate-300 max-w-lg leading-relaxed font-medium">
              Transformez votre quartier, une action à la fois. De l'aide scolaire au nettoyage de proximité, la solidarité marocaine n'a plus de frontières.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="bg-primary hover:bg-red-700 text-white font-black text-lg h-16 px-10 rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:-translate-y-1">
                <Link href="/proposer-un-besoin" className="flex items-center gap-2">
                  Lancer une initiative <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 font-bold h-16 px-10 rounded-2xl backdrop-blur-md transition-all">
                <Link href="#explore">Découvrir les besoins</Link>
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-8 border-t border-white/10">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#1a2b3c] bg-slate-400 overflow-hidden shadow-xl" />
                ))}
              </div>
              <div className="text-slate-400 text-sm font-medium">
                <span className="text-white font-bold">+2,400</span> bénévoles actifs ce mois-ci
              </div>
            </div>
          </div>

          {/* Featured Decorative Card */}
          <div className="hidden lg:block relative group animate-in fade-in zoom-in duration-1000">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full group-hover:bg-primary/30 transition-all" />
            <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-2 rounded-[3rem] overflow-hidden rotate-2 group-hover:rotate-1 transition-all">
              <img
                src="/Set of 12 Moroccan Moroccan cup.jpg"
                alt="Moroccan Solidarity"
                className="w-full aspect-[4/5] object-cover rounded-[2.5rem] grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Zellige Borders */}
      <section className="relative z-20 -mt-10 mb-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Actions", value: "850+", icon: Heart },
              { label: "Villes", value: "24", icon: MapPin },
              { label: "Membres", value: "12k", icon: Users },
              { label: "Impact", value: "Direct", icon: Sparkles },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-50 flex flex-col items-center text-center group hover:bg-primary transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-all">
                  <stat.icon className="w-6 h-6 text-primary group-hover:text-secondary" />
                </div>
                <div className="text-3xl font-black text-slate-800 group-hover:text-white mb-1 transition-all">{stat.value}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-white/80 transition-all">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <main className="flex-grow container mx-auto px-6 pb-24" id="explore">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
            <div className="space-y-3">
              <h2 className="text-4xl font-black tracking-tight text-slate-900">
                Actions Solidaires <span className="text-primary font-serif">Récentes</span>
              </h2>
              <p className="text-slate-500 font-medium text-lg">
                Contribuez à l'impact collectif près de chez vous.
              </p>
            </div>
            <div className="w-full md:w-auto min-w-[300px]">
              <FilterBar />
            </div>
          </div>

          {needsData.length === 0 ? (
            <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-slate-100 flex flex-col items-center">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8">
                <Sparkles className="w-12 h-12 text-slate-200" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-3"> Aucune initiative trouvée </h3>
              <p className="text-slate-500 max-w-md mx-auto mb-10 text-lg leading-relaxed">
                Soyez le pionnier de la solidarité. Publiez le premier besoin de votre secteur !
              </p>
              <Button asChild size="lg" className="rounded-2xl font-black bg-slate-900 hover:bg-black px-10 h-14">
                <Link href="/proposer-un-besoin">Commencer maintenant</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {needsData.map((need: any) => (
                <NeedCard
                  key={need.id}
                  need={{
                    ...need,
                    participationCount: need.participations?.length || 0
                  }}
                  session={session}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Newsletter / CTA Section with Moroccan Map */}
      <section className="container mx-auto px-6 pb-20">
        <div className="bg-primary rounded-[3rem] p-12 relative overflow-hidden text-white shadow-2xl shadow-primary/30">
          <div className="absolute inset-0 bg-[url('/pattern-zellige.svg')] opacity-10" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl font-black mb-6">Prêt à faire la différence ?</h2>
            <p className="text-white/80 text-lg mb-8 font-medium">Rejoignez des milliers de citoyens marocains qui transforment leur quotidien par l'entraide de proximité.</p>
            <Button asChild className="bg-secondary text-slate-900 hover:bg-yellow-400 font-black h-14 px-10 rounded-2xl shadow-xl border-none">
              <Link href="/signup">Rejoindre l'aventure 🤝</Link>
            </Button>
          </div>
          {/* Absolue image of cups or similar in bottom right */}
          <img src="/Set of 12 Moroccan Moroccan cup.jpg" className="absolute bottom-[-10%] right-[-5%] w-1/3 opacity-20 grayscale-0 mix-blend-overlay rotate-12" alt="" />
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-slate-950 py-20 text-white border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white text-xl">🤝</div>
                <span className="text-2xl font-black tracking-tighter">DirKhir</span>
              </div>
              <p className="text-slate-400 max-w-sm font-medium">La plateforme citoyenne dédiée à la coordination des initiatives de solidarité locale de Tanger à Lagouira.</p>
            </div>
            <div className="space-y-4">
              <h4 className="font-black uppercase tracking-widest text-xs text-primary">Plateforme</h4>
              <nav className="flex flex-col gap-3 text-slate-400 font-bold text-sm">
                <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
                <Link href="/proposer-un-besoin" className="hover:text-white transition-colors">Action</Link>
                <Link href="/mon-espace" className="hover:text-white transition-colors">Espace Membre</Link>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="font-black uppercase tracking-widest text-xs text-primary">Légal</h4>
              <nav className="flex flex-col gap-3 text-slate-400 font-bold text-sm">
                <Link href="#" className="hover:text-white transition-colors">Confidentialité</Link>
                <Link href="#" className="hover:text-white transition-colors">Termes & Conditions</Link>
                <Link href="#" className="hover:text-white transition-colors">Contact</Link>
              </nav>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-slate-500 font-medium text-xs uppercase tracking-widest">
            <div>© 2026 DirKhir - Plateforme Nationale Citoyenne.</div>
            <div className="flex gap-6">
              <span>Fait avec ❤️ au Maroc</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
