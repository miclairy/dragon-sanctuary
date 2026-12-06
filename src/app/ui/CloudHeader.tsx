'use client';

import Link from 'next/link';
import { alegreya } from '@/app/ui/fonts';
import { gsap } from 'gsap';
import Rainbow from '@/assets/rainbow.svg';
import Cloud from '@/assets/cloud.svg';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

gsap.registerPlugin(DrawSVGPlugin);
gsap.registerPlugin(useGSAP);

export const CloudHeader = () => {
    const cloudLeftRef = useRef<HTMLImageElement>(null);
    const cloudRightRef = useRef<HTMLImageElement>(null);
    const rainbowRef = useRef<SVGSVGElement>(null);
    const timeline = gsap.timeline({ paused: true });

    useGSAP(
        () => {
            timeline.to(cloudLeftRef.current, {
                x: -28 * 4,
                y: 34,
                rotate: -12,
                opacity: 1,
                duration: 1,
                ease: 'power1.inOut',
            });
            timeline.to(
                cloudRightRef.current,
                {
                    x: 28 * 4,
                    y: 34,
                    rotate: 12,
                    opacity: 1,
                    duration: 1,
                    drawSVG: 0,
                    ease: 'power1.inOut',
                },
                '<',
            );
            if (!rainbowRef.current) return;
            const paths = rainbowRef.current.querySelectorAll('path');
            gsap.set(paths, { drawSVG: 0 });

            timeline.to(
                paths,
                {
                    drawSVG: '100%',
                    duration: 2,
                    stagger: 0.05,
                    ease: 'power2.inOut',
                },
                '-=15%',
            );
        },
        { scope: rainbowRef },
    );
    return (
        <div className="flex place-content-center pt-4 max-w-screen overflow-x-clip overflow-y-visible">
            <div
                className="relative inline-flex items-center justify-center mt-18"
                onMouseEnter={() => {
                    timeline.play();
                }}
            >
                <Cloud
                    ref={cloudLeftRef}
                    width={200}
                    height="auto"
                    alt="fluffy cloud"
                    className="-z-10 lg:z-0 absolute opacity-75 lg:mr-60 mr-20 -rotate-6 mt-10"
                />
                <Rainbow
                    alt="beautiful rainbow stretching between two clouds"
                    ref={rainbowRef}
                    className="absolute opacity-80 -z-20 -mt-4 w-125 max-w-screen h-auto"
                />

                <Link href="/">
                    <h1 className={`${alegreya.className} text-4xl text-center text-purpleDark z-10`}>
                        Dragon Sanctuary
                    </h1>
                </Link>

                <Cloud
                    ref={cloudRightRef}
                    width={200}
                    height="auto"
                    alt="fluffy cloud"
                    className="-z-10 lg:z-0 absolute opacity-75 lg:ml-60 ml-16 rotate-6 mt-10 overflow-hidden"
                />
            </div>
        </div>
    );
};