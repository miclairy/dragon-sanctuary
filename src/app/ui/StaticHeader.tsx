
import Link from 'next/link';
import { alegreya } from '@/app/ui/fonts';
import Rainbow from '@/assets/rainbow.svg';
import Cloud from '@/assets/cloud.svg';

export const StaticHeader = () => {
  return (
        <div className="flex place-content-center pt-4 max-w-screen overflow-x-clip overflow-y-visible">
          <div className="relative inline-flex items-center justify-center mt-18">
              {/* Left cloud */}
                <Cloud
                    alt="fluffy cloud"
                  className="
                        -z-10 lg:z-0
                        absolute w-35 sm:w-50
                        sm:mr-60 mr-30
                        -translate-x-28 translate-y-8.5
                        -rotate-14
                        opacity-100
                    "
                />

              {/* Rainbow */}
                <Rainbow
                    alt="beautiful rainbow stretching between two clouds"
                  className="absolute opacity-80 -mt-15 sm:-mt-4 -z-20 w-100 sm:w-125 max-w-screen h-auto"
                />

              {/* Title */}
              <Link href="/">
                    <h1 className={`${alegreya.className} text-4xl text-center text-purpleDark z-10`}>
                        Dragon Sanctuary
                    </h1>
                </Link>

              {/* Right cloud */}
                <Cloud
                    alt="fluffy cloud"
                  className="
                        -z-10 lg:z-0
                        w-35 sm:w-50 absolute
                        sm:ml-60 ml-25
                        translate-x-28 translate-y-8.5
                        rotate-14
                        opacity-100
                    "
                />
            </div>
        </div>
    );
};
