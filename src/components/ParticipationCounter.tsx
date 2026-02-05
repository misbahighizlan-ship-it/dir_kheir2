"use client";

import { Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface ParticipationCounterProps {
    count: number;
    className?: string;
}

export function ParticipationCounter({ count, className }: ParticipationCounterProps) {
    return (
        <div className={cn("flex items-center gap-2 text-sm font-medium text-amber-700 bg-amber-50 p-2 rounded-md transition-all", className)}>
            <Users className="w-4 h-4" />
            <span>🔥 {count} citoyens aident déjà</span>
        </div>
    );
}
