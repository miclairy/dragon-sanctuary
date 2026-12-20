import type { Metadata } from 'next';
import '@/app/ui/globals.css';
import { joseFinSans } from '@/app/ui/fonts';
import { Navigation } from '@/app/ui/Navigation';
import { Footer } from '@/app/ui/Footer';
import { RainbowTitle } from '@/app/ui/RainbowTitle';

export const metadata: Metadata = {
    title: 'Dragon Sanctuary',
    description: 'Together we protect these beautiful creatures',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${joseFinSans.className} h-screen flex flex-col antialiased bg-linear-to-r from-blueLight to-pinkLight`}
            >
                <header>
                    <div className="h-screen flex-col place-content-center">
                        <RainbowTitle />
                        <div className="mt-5">
                            <Navigation />
                        </div>
                    </div>
                </header>
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}