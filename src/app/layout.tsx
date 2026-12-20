import type { Metadata } from 'next';
import '@/app/ui/globals.css';
import { joseFinSans } from '@/app/ui/fonts';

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
                className={`${joseFinSans.className} h-dvh flex flex-col antialiased bg-linear-to-r from-blueLight to-pinkLight`}
            >
                <main>{children}</main>
            </body>
        </html>
    );
}