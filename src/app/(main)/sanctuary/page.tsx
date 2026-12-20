import { TerrainDragons } from '@/(Sanctuary)/TerrainDragons';
import { TERRAIN } from '@/app/(main)/create/creationSteps';

export default function Sanctuary() {
    return (
        <div className="mt-8">
            {Object.values(TERRAIN).map((terrain) => {
                return (
                    <div
                        key={terrain}
                        style={{ backgroundImage: `url(/backdrops/${terrain}.svg)` }}
                        className="lg:bg-contain bg-center bg-cover  bg-repeat-x min-h-125"
                    >
                        <TerrainDragons filter={terrain} />
                    </div>
                );
            })}
        </div>
    );
}
