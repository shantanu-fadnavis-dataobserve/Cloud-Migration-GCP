import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import StepIndicator from '../components/wizard/StepIndicator';
import ScopeSelection from '../components/wizard/steps/ScopeSelection';
import PatternSelection from '../components/wizard/steps/PatternSelection';
import ConfigurationForm from '../components/wizard/steps/ConfigurationForm';
import ReviewStep from '../components/wizard/steps/ReviewStep';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NewMigration = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        scope: null,
        pattern: null,
        sourceCreds: '',
        targetRegion: 'us-central1',
        targetName: '',
        isContinuous: true,
        transferMode: 'copy', // 'copy' | 'mirror'
        schedule: 'now',
        conflictResolution: 'skip'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const updateData = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleNext = () => setStep(prev => prev + 1);
    const handleBack = () => setStep(prev => prev - 1);

    const handleSubmit = () => {
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="max-w-xl mx-auto mt-20 text-center">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-12 rounded-2xl shadow-lg border border-gray-100"
                >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="h-10 w-10 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Submitted!</h2>
                    <p className="text-gray-500 mb-8">
                        Your migration request for <strong>{formData.scope?.name}</strong> has been sent for approval. You will be notified once reviewed.
                    </p>
                    <div className="flex justify-center space-x-4">
                        <Button variant="outline" onClick={() => navigate('/')}>Back to Dashboard</Button>
                        <Button onClick={() => navigate('/')}>Track Status</Button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">New Migration Request</h1>
                    <p className="text-gray-500">Self-service wizard to move your data to Google Cloud.</p>
                </div>
            </div>

            <StepIndicator currentStep={step} />

            <div className="mt-8 mb-12 min-h-[400px]">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <ScopeSelection
                            key="step1"
                            selectedData={formData.scope}
                            onSelect={(node) => updateData('scope', node)}
                        />
                    )}
                    {step === 2 && (
                        <PatternSelection
                            key="step2"
                            selectedPattern={formData.pattern}
                            onSelect={(pid) => updateData('pattern', pid)}
                        />
                    )}
                    {step === 3 && (
                        <ConfigurationForm
                            key="step3"
                            data={formData}
                            onChange={updateData}
                        />
                    )}
                    {step === 4 && (
                        <ReviewStep
                            key="step4"
                            data={formData}
                        />
                    )}
                </AnimatePresence>
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={step === 1}
                    className={step === 1 ? 'invisible' : ''}
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>

                {step < 4 ? (
                    <Button
                        onClick={handleNext}
                        disabled={
                            (step === 1 && !formData.scope) ||
                            (step === 2 && !formData.pattern)
                        }
                    >
                        Next Step <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                ) : (
                    <Button onClick={handleSubmit} isLoading={isSubmitting} className="bg-green-600 hover:bg-green-700">
                        Submit Request
                    </Button>
                )}
            </div>
        </div>
    );
};

export default NewMigration;
