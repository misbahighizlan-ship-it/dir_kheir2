import { type Metadata } from "next";
import SignInForm from "./form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Connexion | DirKhir",
};

export default function SignInPage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0b]">
      {/* Background with Map Typography */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Moroccan typography Map.jpg"
          alt="Morocco Map"
          className="w-full h-full object-cover opacity-20 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1a2b3c] via-[#1a2b3c]/80 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-primary font-black uppercase tracking-widest text-[10px] mb-8 transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Retour à l'accueil
        </Link>

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 shadow-2xl">
          <div className="mb-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center text-3xl mx-auto mb-6 shadow-xl shadow-primary/20 rotate-3">
              🤝
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Bon retour !</h1>
            <p className="text-white/50 font-medium">Connectez-vous pour continuer l'entraide.</p>
          </div>

          <SignInForm />

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-white/40 text-sm font-medium mb-4">Pas encore de compte ?</p>
            <Link href="/signup" className="inline-flex items-center justify-center w-full h-14 rounded-2xl border-2 border-white/10 text-white font-black uppercase tracking-widest text-xs hover:bg-white/5 transition-all">
              Rejoindre la communauté 🇲🇦
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Zellige background pattern */}
      <div className="absolute inset-0 bg-[url('/pattern-zellige.svg')] opacity-[0.03] pointer-events-none" />
    </div>
  );
}
