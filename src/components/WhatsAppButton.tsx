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
    const cleanNumber = number.replace(/\D/g, "");
    const waLink = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

    return (
        <Button asChild className={cn("bg-[#25D366] hover:bg-[#128C7E] text-white", className)}>
            <Link href={waLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                {label}
            </Link>
        </Button>
    );
}
