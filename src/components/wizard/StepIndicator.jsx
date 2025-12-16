import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Check } from 'lucide-react';

const steps = [
    { id: 1, name: 'Scope' },
    { id: 2, name: 'Pattern' },
    { id: 3, name: 'Configure' },
    { id: 4, name: 'Review' },
];

const StepIndicator = ({ currentStep }) => {
    return (
        <div className="w-full py-6">
            <div className="flex items-center justify-center space-x-4">
                {steps.map((step, index) => {
                    const isCompleted = currentStep > step.id;
                    const isCurrent = currentStep === step.id;

                    return (
                        <div key={step.id} className="flex items-center">
                            {/* Line Connector */}
                            {index > 0 && (
                                <div className={cn(
                                    "h-1 w-12 mx-2 rounded-full transition-colors duration-300",
                                    isCompleted || isCurrent ? "bg-blue-600" : "bg-gray-200"
                                )} />
                            )}

                            {/* Step Circle */}
                            <div className="relative">
                                <motion.div
                                    initial={false}
                                    animate={{
                                        backgroundColor: isCompleted || isCurrent ? '#2563EB' : '#E5E7EB',
                                        scale: isCurrent ? 1.1 : 1,
                                    }}
                                    className={cn(
                                        "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors duration-300",
                                        isCompleted || isCurrent ? "border-blue-600" : "border-gray-200 text-gray-400"
                                    )}
                                >
                                    {isCompleted ? (
                                        <Check className="w-6 h-6 text-white" />
                                    ) : (
                                        <span className={cn("font-bold text-sm", isCurrent ? "text-white" : "text-gray-500")}>
                                            {step.id}
                                        </span>
                                    )}
                                </motion.div>

                                {/* Step Label */}
                                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-20 text-center">
                                    <span className={cn(
                                        "text-xs font-semibold uppercase tracking-wider",
                                        isCurrent ? "text-blue-600" : "text-gray-400"
                                    )}>
                                        {step.name}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StepIndicator;
