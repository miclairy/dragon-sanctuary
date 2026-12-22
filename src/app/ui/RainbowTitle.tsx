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

export const RainbowTitle = () => {
    const cloudLeftRef = useRef<HTMLImageElement>(null);
    const cloudRightRef = useRef<HTMLImageElement>(null);
    const rainbowRef = useRef<SVGSVGElement>(null);
    const timeline = gsap.timeline({ paused: true });
    const mm = gsap.matchMedia();

    useGSAP(
        () => {
            mm.add(
                {
                    isMobile: '(max-width: 47.9375rem)',
                    isTablet: '(min-width: 48rem) and (max-width: 63.9375rem)',
                    isDesktop: '(min-width: 64rem)',
                    reduceMotion: '(prefers-reduced-motion: reduce)',
                },
                (context) => {
                    // context.conditions has a boolean property for each condition defined above indicating if it's matched or not.
                    if (!context.conditions) return;
                    const { isDesktop, isMobile, isTablet, reduceMotion } = context.conditions;
                    timeline.to(cloudLeftRef.current, {
                        x: isDesktop ? -200 : -112,
                        y: isDesktop ? 60 : 34,
                        rotate: -12,
                        opacity: 1,
                        duration: 1,
                        ease: 'power1.inOut',
                    });
                    timeline.to(
                        cloudRightRef.current,
                        {
                            x: isDesktop ? 200 : 112,
                            y: isDesktop ? 60 : 34,
                            rotate: 12,
                            opacity: 1,
                            duration: 1,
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
                    if (reduceMotion) {
                        timeline.progress(1).pause();
                        return;
                    }
                    if (isMobile || isTablet) timeline.play();
                },
            );
        },
        { scope: rainbowRef },
    );
    return (
        <div className="flex place-content-center max-w-dvw overflow-x-clip overflow-y-visible">
            <div
                className="relative inline-flex items-center justify-center"
                onMouseEnter={() => {
                    timeline.play();
                }}
            >
                <Cloud
                    ref={cloudLeftRef}
                    alt="fluffy cloud"
                    className="-z-10 lg:z-0 absolute opacity-75 w-50 -mt-15 sm:mt-0 lg:w-60 md:mr-120 sm:mr-80 mr-20 -rotate-6"
                />
                <Rainbow
                    alt="beautiful rainbow stretching between two clouds"
                    ref={rainbowRef}
                    className="absolute opacity-80 -z-20 -mt-35 md:w-200 lg:w-250 sm:w-150 w-100 h-auto"
                />

                <Link href="/sanctuary">
                    <h1 className={`${alegreya.className} text-5xl md:text-7xl text-center text-purpleDark z-10`}>
                        Dragon Sanctuary
                    </h1>
                </Link>

                <Cloud
                    ref={cloudRightRef}
                    alt="fluffy cloud"
                    className="-z-10 lg:z-0 w-50 lg:w-60 -mt-15 sm:mt-0 absolute opacity-75 md:ml-120 sm:ml-80 ml-25 rotate-6"
                />
            </div>
        </div>
    );
};
