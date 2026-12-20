import { Navigation } from './ui/Navigation';
import { RainbowTitle } from './ui/RainbowTitle';

export default function Home() {
    return (
        <header>
            <div className="h-dvh flex-col place-content-center">
                <RainbowTitle />
                <div className="mt-5">
                    <Navigation />
                </div>
            </div>
        </header>
    );
}