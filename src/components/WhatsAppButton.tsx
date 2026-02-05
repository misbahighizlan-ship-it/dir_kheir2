import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
    number: string;
    message?: string;
    label?: string;
    className?: string;
}

export function WhatsAppButton({ number, message = "Bonjour, je viens de Dir-Khir", label = "Contacter", className }: WhatsAppButtonProps) {
    if (!number) return null;

    let cleanNumber = number.replace(/\D/g, "");

    // Auto-fix Moroccan local format (starts with 0, total 10 digits)
    if (cleanNumber.startsWith("0") && cleanNumber.length === 10) {
        cleanNumber = "212" + cleanNumber.substring(1);
    } else if (cleanNumber.length === 9 && (cleanNumber.startsWith("6") || cleanNumber.startsWith("7"))) {
        // Handle 9 digits starting with 6 or 7 (missing country code and leading 0)
        cleanNumber = "212" + cleanNumber;
    }

    const waLink = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

    return (
        <Button asChild className={cn("bg-[#25D366] hover:bg-[#128C7E] text-white border-none", className)}>
            <a href={waLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                {label}
            </a>
        </Button>
    );
}
