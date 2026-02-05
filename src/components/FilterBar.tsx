"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export function FilterBar() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const handleFilter = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value && value !== "_all") {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.replace(`${pathname}?${params.toString()}`);
    };

    const clearFilters = () => {
        router.replace(pathname);
    };

    const currentCity = searchParams.get("city") || "";
    const currentCategory = searchParams.get("category") || "";

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border mb-8 flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 w-full sm:w-auto">
                <Select value={currentCity} onValueChange={(val) => handleFilter("city", val)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Toutes les villes" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="_all">Toutes les villes</SelectItem>
                        <SelectItem value="Casablanca">Casablanca</SelectItem>
                        <SelectItem value="Marrakech">Marrakech</SelectItem>
                        <SelectItem value="Agadir">Agadir</SelectItem>
                        <SelectItem value="Rabat">Rabat</SelectItem>
                        <SelectItem value="Tanger">Tanger</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex-1 w-full sm:w-auto">
                <Select value={currentCategory} onValueChange={(val) => handleFilter("category", val)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Toutes les catégories" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="_all">Toutes les catégories</SelectItem>
                        <SelectItem value="Nettoyage">Nettoyage</SelectItem>
                        <SelectItem value="Aide Scolaire">Aide Scolaire</SelectItem>
                        <SelectItem value="Dons Urgents">Dons Urgents</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {(currentCity || currentCategory) && (
                <Button variant="ghost" size="icon" onClick={clearFilters} className="shrink-0 text-muted-foreground hover:text-destructive">
                    <X className="w-5 h-5" />
                </Button>
            )}
        </div>
    );
}
