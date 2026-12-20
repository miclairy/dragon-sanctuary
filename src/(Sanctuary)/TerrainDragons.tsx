import { getCachedDragons, getDragonCount } from '@/app/(main)/gallery/actions/getCached';
import { Terrain } from '@/app/(main)/create/creationSteps';
import { DragonList } from '@/app/ui/DragonList';
import { PeekabooCard } from '@/(Sanctuary)/PeekabooCard';

export const TerrainDragons = async ({ filter }: { filter: Terrain }) => {
    const count = await getDragonCount(filter);
    if (!count) {
        return null;
    }

    const dragons = await getCachedDragons(filter, 0);

    return (
        <div>
            <DragonList
                initialDragons={dragons}
                terrain={filter}
                count={count}
                initialSkip={dragons.length}
                Card={PeekabooCard}
            />
        </div>
    );
};