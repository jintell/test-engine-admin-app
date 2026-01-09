import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Step {
    id: number;
    title: string;
    description?: string;
}

interface StepIndicatorProps {
    steps: Step[];
    currentStep: number;
    onStepClick?: (step: number) => void;
}

export default function StepIndicator({ steps, currentStep, onStepClick }: StepIndicatorProps) {
    return (
        <div className="w-full" data-testid="step-indicator">
            <div className="flex justify-between">
                {steps.map((step, index) => {
                    const isCompleted = currentStep > step.id;
                    const isCurrent = currentStep === step.id;
                    const isClickable = onStepClick && (isCompleted || isCurrent);

                    return (
                        <div key={step.id} className="flex flex-1 items-center">
                            <div className="flex flex-col items-center flex-1">
                                <button
                                    type="button"
                                    onClick={() => isClickable && onStepClick?.(step.id)}
                                    disabled={!isClickable}
                                    className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                                        isCompleted && "bg-primary text-primary-foreground",
                                        isCurrent && "bg-primary text-primary-foreground ring-4 ring-primary/20",
                                        !isCompleted && !isCurrent && "bg-muted text-muted-foreground",
                                        isClickable && "cursor-pointer"
                                    )}
                                    data-testid={`step-indicator-${step.id}`}
                                >
                                    {isCompleted ? <Check className="w-5 h-5" /> : step.id}
                                </button>
                                <span
                                    className={cn(
                                        "mt-2 text-xs font-medium text-center hidden sm:block",
                                        isCurrent ? "text-foreground" : "text-muted-foreground"
                                    )}
                                >
                  {step.title}
                </span>
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={cn(
                                        "h-0.5 flex-1 mx-2",
                                        currentStep > step.id ? "bg-primary" : "bg-muted"
                                    )}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
