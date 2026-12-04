'use client';

import Image from 'next/image';
import Link from 'next/link';
import { alegreya } from '@/app/ui/fonts';
import { gsap } from 'gsap';
import Rainbow from '@/assets/rainbow.svg';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

gsap.registerPlugin(DrawSVGPlugin);
gsap.registerPlugin(useGSAP);

export const CloudHeader = () => {
    const cloudLeftRef = useRef<HTMLImageElement>(null);

    const cloudRightRef = useRef<HTMLImageElement>(null);
    const rainbowRef = useRef<SVGSVGElement>(null);

    useGSAP(
        () => {
            // gsap code here...
            if (!rainbowRef.current) return;
            const paths = rainbowRef.current.querySelectorAll('path');

            gsap.set(paths, { drawSVG: 0 });
        },
        { scope: rainbowRef },
    );
    return (
        <div className="flex place-content-center pt-4 overflow-x-hidden max-w-screen">
            <div
                className="inline-flex gap-2 items-center justify-center mt-24"
                onMouseEnter={() => {
                    gsap.to(cloudLeftRef.current, {
                        x: -28 * 4,
                        y: 4,
                        rotate: -12,
                        opacity: 95,
                        duration: 0.7,
                        ease: 'power1.inOut',
                    });
                    gsap.to(cloudRightRef.current, {
                        x: 28 * 4,
                        y: 4,
                        rotate: 12,
                        opacity: 95,
                        duration: 0.7,
                        drawSVG: 0,
                        ease: 'power1.inOut',
                    });
                    // var tl = gsap.timeline();
                    if (!rainbowRef.current) return;
                    const paths = rainbowRef.current.querySelectorAll('path');

                    gsap.to(paths, {
                        drawSVG: '100%',
                        duration: 2,
                        // stagger: 0.15,
                        ease: 'power2.inOut',
                    });
                }}
            >
                <Image
                    ref={cloudLeftRef}
                    src="cloud.svg"
                    width={200}
                    height={200}
                    alt="fluffy cloud"
                    className="-z-10 lg:z-0 absolute opacity-75 lg:mr-60 mr-20 -rotate-6 mt-2.5"
                    //duration-700 ease-in-out transition transform group-hover:translate-y-1  group-hover:-translate-x-28 group-hover:-rotate-12 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                />
                <Rainbow
                    width={500}
                    height={500}
                    ref={rainbowRef}
                    className="absolute opacity-80 -z-20 -mt-22"
                ></Rainbow>
                {/*<Image
                    ref={rainbowRef}
                    src="rainbow-thin.svg"
                    width={500}
                    height={500}
                    alt="rainbow"
                    className="absolute opacity-80 -z-20 -mt-20"
                ></Image>*/}

                <Link href="/">
                    <h1 className={`${alegreya.className} text-4xl py-4 text-center text-purpleDark z-10 mt-2.5`}>
                        Dragon Sanctuary
                    </h1>
                </Link>
                <Image
                    src="cloud.svg"
                    ref={cloudRightRef}
                    width={225}
                    height={50}
                    alt="fluffy cloud"
                    className="-z-10 lg:z-0 absolute opacity-75 lg:ml-60 ml-16 rotate-6"
                    // duration-700 ease-in-out transition transform group-hover:translate-y-1  group-hover:translate-x-28 group-hover:rotate-12 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                />
            </div>
        </div>
    );
};