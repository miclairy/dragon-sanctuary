
'use client';

import Link, { LinkProps } from 'next/link';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import Sun from '@/assets/sun.svg';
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
    'sm:translate-y-5 -translate-y-7 ml-24 sm:ml-0 before:rotate-[-2deg]',
];

export const Navigation = ({ smallHeader = false }: NavigationProps) => {
    const pathName = usePathname();

    return (
        <nav className="pt-8 pb-4 flex items-center place-content-center flex-wrap">
            {NavLinks.map(({ key, href, title }, index) => (
                <div key={key} className="my-4">
                    {pathName === href && (
                        <Sun
                            className={clsx(
                                'absolute',
                                smallHeader
                                    ? `lg:w-15 w-10 md:w-12 lg:-mt-12 -mt-16`
                                    : 'w-15 -mt-16 md:-mt-14 md:w-17 lg:-mt-12 lg:w-20',
                            )}
                            alt="sun"
                        />
                    )}
                    <Link
                        href={href}
                        style={{ backgroundImage: `url(/cloud.svg)` }}
                        className={clsx(
                            'relative flex justify-center bg-no-repeat bg-contain bg-center rounded-t-lg text-pinkDark hover:text-purple opacity-95',
                            smallHeader
                                ? `p-3 lg:p-8 text-xl `
                                : `p-6 md:p-8 lg:p-12 text-xl lg:text-2xl ${cloudStyles[index]}`
                        )}
                    >
                        {title}
                    </Link>
                </div>
            ))}
        </nav>
    );
};