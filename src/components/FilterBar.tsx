"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FilterBar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const updateFilter = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value && value !== "_all") {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`?${params.toString()}`);
    };

    return (
        <div className="flex flex-col sm:flex-row items-end gap-4 bg-white p-5 rounded-[2rem] border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
            <div className="grid grid-cols-2 gap-4 w-full">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Ville</label>
                    <Select
                        defaultValue={searchParams.get("city") || "_all"}
                        onValueChange={(val: string) => updateFilter("city", val)}
                    >
                        <SelectTrigger className="h-12 border-slate-100 bg-slate-50/50 hover:bg-slate-100 transition-all rounded-2xl text-slate-700 font-bold px-5">
                            <SelectValue placeholder="Toutes les villes" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl border-slate-100 shadow-2xl p-2 font-bold text-slate-700">
                            <SelectItem value="_all">Toutes les villes</SelectItem>
                            <SelectItem value="Casablanca">Casablanca</SelectItem>
                            <SelectItem value="Marrakech">Marrakech</SelectItem>
                            <SelectItem value="Agadir">Agadir</SelectItem>
                            <SelectItem value="Rabat">Rabat</SelectItem>
                            <SelectItem value="Tanger">Tanger</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Catégorie</label>
                    <Select
                        defaultValue={searchParams.get("category") || "_all"}
                        onValueChange={(val: string) => updateFilter("category", val)}
                    >
                        <SelectTrigger className="h-12 border-slate-100 bg-slate-50/50 hover:bg-slate-100 transition-all rounded-2xl text-slate-700 font-bold px-5">
                            <SelectValue placeholder="Toutes les catégories" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl border-slate-100 shadow-2xl p-2 font-bold text-slate-700">
                            <SelectItem value="_all">Toutes les catégories</SelectItem>
                            <SelectItem value="Nettoyage">Nettoyage & Environnement</SelectItem>
                            <SelectItem value="Aide Scolaire">Soutien Scolaire</SelectItem>
                            <SelectItem value="Dons Urgents">Dons & Iftar</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Button className="h-12 w-full sm:w-auto px-8 bg-primary hover:bg-red-700 text-white rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 font-black uppercase tracking-widest text-[10px] border-none">
                <Search className="h-4 w-4" />
                <span>Rechercher</span>
            </Button>
        </div>
    );
}
