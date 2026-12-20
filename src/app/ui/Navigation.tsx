
'use client';

import Link, { LinkProps } from 'next/link';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface NavLink extends LinkProps {
    key: string;
    title: string;
}

interface NavigationProps {
    smallHeader?: boolean;
}

const NavLinks: NavLink[] = [
    {
        key: 'create',
        href: '/create',
        title: 'Discover',
    },
    {
        key: 'sanctuary',
        href: '/sanctuary',
        title: 'Sanctuary',
    },
    {
        key: 'about',
        href: '/about',
        title: 'About',
    },
    {
        key: 'gallery',
        href: '/gallery',
        title: 'Gallery',
    },
];

const cloudStyles = [
    '-translate-y-2 before:rotate-[-3deg]',
    'translate-y-3 before:rotate-[2deg]',
    '-translate-y-4 before:rotate-[4deg]',
    '-translate-y-10 translate-x-24 sm:translate-0 before:rotate-[-2deg]',
];

export const Navigation = ({ smallHeader = false }: NavigationProps) => {
    const pathName = usePathname();

    return (
        <nav className="pt-8 pb-4 flex items-center place-content-center flex-wrap">
            {NavLinks.map(({ key, href, title }, index) => (
                <div key={key} className="my-4">
                    {pathName === href && (
                        <Image className="absolute -my-6" src="sun.svg" width={60} height={60} alt="sun" />
                    )}
                    <Link
                        href={href}
                        style={{ backgroundImage: `url(/cloud.svg)` }}
                        className={clsx(
                            'relative flex justify-center bg-no-repeat bg-contain bg-center rounded-t-lg text-pinkDark hover:text-purple opacity-95',
                            smallHeader
                                ? `p-5 lg:p-8 text-xl `
                                : `p-6 lg:p-12 text-xl lg:text-2xl ${cloudStyles[index]}`
                        )}
                    >
                        {title}
                    </Link>
                </div>
            ))}
        </nav>
    );
};