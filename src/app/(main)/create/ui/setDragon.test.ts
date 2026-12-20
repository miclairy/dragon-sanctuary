import { setDragon } from '@/app/(main)/create/ui/setDragon';
import { dragonInput, svgResult } from '@/app/(main)/create/__stubs__/dragonInput';
import { saveDragon } from '@/app/(main)/create/actions/saveDragon';

vi.mock('../actions/saveDragon');

vi.mock('uuid', () => ({
    v4: vi.fn().mockReturnValue('mockKey'),
}));


describe('Set Dragon', () => {

    beforeAll(() => {
      process.env = Object.assign(process.env, { NODE_ENV: 'production' });
    });

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('stores dragon and image', async () => {
        const setSvg = vi.fn();
        const error = await setDragon(setSvg, dragonInput);
        expect(error).toBeUndefined();
        expect(setSvg).toHaveBeenCalledWith(svgResult);
        expect(saveDragon).toHaveBeenCalledWith(svgResult, dragonInput);
    });

});