'use client';
import { alegreya } from '@/app/ui/fonts';
import { Credits } from '../../ui/Credits';

export default function About() {
    return (
        <div className="bg-purpleLight p-2 rounded-xl h-dvh lg:h-200 sm:w-dvw lg:max-w-3xl mx-auto flex">
            <div className="m-1 rounded-xl border-dashed border-blue border-2 flex flex-col flex-1">
                <h2 className={`${alegreya.className} text-3xl pb-2 text-purple m-2`}> Queen of the Dragons? </h2>

                <p className="text-lg m-2">
                    I got you excited there but I am ashamed to say I am not a queen of anything. I'm just a common
                    software developer messing around with my personal website.
                </p>

                <div className="m-2">
                    <h3 className="my-2"> Evidence that a real person made this site: </h3>
                    <ul className="ml-5 text-pinkDark font-semibold underline list-disc">
                        <li>
                            <a href="https://github.com/miclairy"> Github </a>
                        </li>

                        <li>
                            <a href="https://www.linkedin.com/in/clairebarnaby/"> LinkedIn </a>
                        </li>
                    </ul>
                </div>
                <p className="m-2">Credits:</p>

                <div className="ml-4 mr-2 italic">
                    <Credits />
                </div>
            </div>
        </div>
    );
}
