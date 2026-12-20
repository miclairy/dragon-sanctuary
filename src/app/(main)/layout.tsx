import type { Metadata } from 'next';
import '@/app/ui/globals.css';
import { joseFinSans } from '@/app/ui/fonts';
import { Navigation } from '@/app/ui/Navigation';
import { StaticHeader } from '@/app/ui/StaticHeader';

export const metadata: Metadata = {
    title: 'Dragon Sanctuary',
    description: 'Together we protect these beautiful creatures',
};

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div
            className={`${joseFinSans.className} flex flex-col antialiased bg-linear-to-r from-blueLight to-pinkLight`}
        >
            <header>
                <div className=" flex-col place-content-center">
                    <StaticHeader />
                    <Navigation />
                </div>
            </header>
            <main>{children}</main>
        </div>
    );
}
