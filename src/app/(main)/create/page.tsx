'use client';

import { CreateDragonForm } from '@/app/(main)/create/ui/CreateDragonForm';
import { useLayoutEffect, useState, useRef } from 'react';
import { GeneratedResult } from '@/app/(main)/create/ui/GeneratedResult';

export default function Create() {
    const [svg, setSvg] = useState<string>();
    const containerRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        requestAnimationFrame(() =>
            containerRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'start',
            }),
        );
    }, []);

    return (
        <div
            className="bg-purpleLight p-2 rounded-xl h-dvh lg:h-200 sm:w-dvw lg:max-w-3xl mx-auto flex"
            ref={containerRef}
        >
            {!svg ? <CreateDragonForm setImageUrl={setSvg} /> : <GeneratedResult svg={svg} />}
        </div>
    );
}