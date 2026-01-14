"use client";

import { Shield, LayoutDashboard, CreditCard, Bell, HelpCircle, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const menuItems = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/portal/dashboard" },
    { label: "Financeiro", icon: CreditCard, href: "/portal/financeiro" },
    { label: "Suporte", icon: HelpCircle, href: "/portal/suporte" },
    { label: "Notificações", icon: Bell, href: "/portal/notificacoes" },
];

export function PortalSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-72 bg-secondary/50 border-r border-white/5 flex flex-col h-screen fixed left-0 top-0 z-40">
            <div className="p-8 border-b border-white/5">
                <Link href="/" className="flex items-center gap-3">
                    <Shield className="w-8 h-8 text-primary fill-primary/10" />
                    <span className="text-xl font-black tracking-tighter uppercase italic">
                        VIGILA<span className="text-primary">TECH</span>
                    </span>
                </Link>
            </div>

            <nav className="flex-1 p-6 space-y-2">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-4 px-6 py-4 font-black uppercase tracking-widest text-[10px] italic transition-all group",
                                isActive
                                    ? "bg-primary text-white"
                                    : "text-slate-500 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-primary")} />
                            {item.label}
                            {isActive && (
                                <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-6 border-t border-white/5">
                <Link
                    href="/login"
                    className="flex items-center gap-4 px-6 py-4 font-black uppercase tracking-widest text-[10px] italic text-slate-500 hover:text-red-500 transition-colors group"
                >
                    <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    Sair do Portal
                </Link>
            </div>
        </aside>
    );
}
