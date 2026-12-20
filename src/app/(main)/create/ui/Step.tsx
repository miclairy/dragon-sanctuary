import { CreationSteps, stepOrder } from '@/app/(main)/create/creationSteps';
import { useFormContext } from 'react-hook-form';
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { Question } from '@/app/(main)/create/ui/Question';
import { formSchema } from '@/app/(main)/create/validation';
import { $ZodIssue } from 'zod/v4/core';

interface Props {
    creationSteps: CreationSteps;
    stepNumber: number;
    setStep: Dispatch<SetStateAction<number>>;
}

export const Step = ({ creationSteps, stepNumber, setStep }: Props) => {
    const { getValues } = useFormContext();
    const { options, freeText } = creationSteps[stepOrder[stepNumber]];
    const attribute = options?.attribute ?? freeText?.title;
    const [error, setError] = useState<$ZodIssue | null>();
    const nextRef = useRef<HTMLButtonElement>(null);

    const validate = () => {
        const { success, error } = attribute
            ? formSchema[attribute].safeParse(getValues(attribute))
            : { success: true };
        setError(error?.issues.pop());
        return success;
    };

    const goToNextStep = () => {
        setError(null);
        if (validate()) {
            setStep((s) => s + 1);
        }
    };

    useEffect(() => {
        if (!attribute) {
            nextRef.current?.focus();
        }
    });

    return (
        <>
            <div className="p-2 flex flex-col overflow-y-scroll flex-1">
                <Question
                    key={stepNumber}
                    creationSteps={creationSteps}
                    stepNumber={stepNumber}
                    error={!!error}
                    goToNextStep={goToNextStep}
                />
                {error && (
                    <span role="alert" className="text-rose-800 lg:m-4">
                        <i>{error.message}</i>
                    </span>
                )}
            </div>

            <div className="w-full flex justify-around align-middle md:my-4 p-2 shrink">
                {stepNumber > 0 && (
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            setError(null);
                            setStep((s) => s - 1);
                        }}
                        className="p-1 m-1 border-solid border-2 border-blue hover:bg-blueLight bg-blue bg-opacity-20"
                    >
                        &lt;-- back away
                    </button>
                )}
                <button
                    ref={nextRef}
                    onClick={(e) => {
                        validate();
                        if (stepNumber !== stepOrder.length - 1) {
                            e.preventDefault();
                            goToNextStep();
                        }
                    }}
                    className="p-1 m-1 border-solid border-2 border-blue hover:bg-blueLight bg-blue bg-opacity-20"
                >
                    keep exploring --&#62;
                </button>
            </div>
        </>
    );
};
