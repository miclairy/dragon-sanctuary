import { FormProvider, useForm } from 'react-hook-form';
import { Prisma } from '@/generated/prisma/client';
import { Dispatch, SetStateAction, useState } from 'react';
import { ErrorBox } from '@/app/ui/ErrorBox';
import { Step } from '@/app/(main)/create/ui/Step';
import { Breath, getCreationSteps, stepOrder } from '@/app/(main)/create/creationSteps';
import { validateDragon } from '@/app/(main)/create/validation';
import { Loading } from '@/app/(main)/create/ui/Loading';
import { setDragon } from '@/app/(main)/create/ui/setDragon';
import DragonCreateInput = Prisma.DragonCreateInput;

export interface CreateDragonForm extends DragonCreateInput {
    breathes: Breath;
}

interface Props {
    setImageUrl: Dispatch<SetStateAction<string | undefined>>;
}

export const CreateDragonForm = ({ setImageUrl }: Props) => {
    const [creationSteps] = useState(getCreationSteps);

    const formMethods = useForm<CreateDragonForm>({
        defaultValues: {
            fins: false,
            feathers: false,
            horns: 0,
            fireBreather: false,
            waterBreather: false,
        },
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>();
    const [step, setStep] = useState(0);
    const { backgroundImage } = creationSteps[stepOrder[step]];

    const onSubmit = async (formInput: CreateDragonForm) => {
        setLoading(true);
        setError(null);
        const { data, success } = validateDragon(formInput);
        if (success) {
            const error = await setDragon(setImageUrl, data);
            setError(error ?? null);
            setLoading(false);
        }
    };

    return (
        <div
            style={{ backgroundImage: `url(/${backgroundImage}.svg)` }}
            className="flex m-1 bg-contain bg-no-repeat bg-center rounded-xl border-dashed border-blue border-2"
        >
            <FormProvider {...formMethods}>
                <form
                    name="Create Dragon"
                    className="flex flex-col"
                    onSubmit={(e) => void formMethods.handleSubmit(onSubmit)(e)}
                >
                    {step < stepOrder.length && !loading && (
                        <Step creationSteps={creationSteps} stepNumber={step} setStep={setStep}></Step>
                    )}
                </form>
                {error && <ErrorBox message={error} />}
                {loading && <Loading />}
            </FormProvider>
        </div>
    );
};
