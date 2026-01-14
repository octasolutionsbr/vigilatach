import { PortalSidebar } from "@/components/portal-sidebar";

export default function PortalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-black text-white">
            <PortalSidebar />
            <main className="flex-1 ml-72 p-12 relative">
                <div className="noise" />
                <div className="relative z-10">
                    {children}
                </div>
            </main>
        </div>
    );
}
