import '@/app/ui/globals.css';
import { Navigation } from '@/app/ui/Navigation';
import { StaticHeader } from '@/app/ui/StaticHeader';

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-dvh flex flex-col">
            <header>
                <StaticHeader />
                <Navigation smallHeader />
            </header>

            <main className="flex-1">{children}</main>
        </div>
    );
}
