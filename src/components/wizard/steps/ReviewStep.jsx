import { motion } from 'framer-motion';
import { Card } from '../../ui/Card';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

const ReviewStep = ({ data }) => {
    return (
        <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="max-w-3xl mx-auto space-y-6"
        >
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
                <AlertCircle className="text-blue-600 h-5 w-5 mt-0.5" />
                <div>
                    <h4 className="font-medium text-blue-800">Review Estimated Cost</h4>
                    <p className="text-sm text-blue-600 mt-1">
                        Based on <strong>{data.transferMode === 'mirror' ? 'Continuous Mirror' : 'One-time Copy'}</strong>,
                        estimated cost is <span className="font-bold">{data.transferMode === 'mirror' ? '$180.00' : '$120.00'}/month</span>.
                    </p>
                </div>
            </div>

            <Card className="overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900">Summary</h3>
                </div>
                <div className="p-6 grid grid-cols-2 gap-y-8 gap-x-12">
                    <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Source Asset</p>
                        <div className="flex items-center space-x-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                            <span className="font-medium text-gray-900">{data.scope?.name || 'Not selected'}</span>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Target Destination</p>
                        <div className="flex items-center space-x-2">
                            <span className="font-medium text-gray-900">{data.targetName || 'Default'}</span>
                            <span className="text-gray-400 text-xs">({data.targetRegion})</span>
                        </div>
                    </div>

                    <div className="col-span-2 border-t border-dashed border-gray-200 pt-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Migration Mode</p>
                                <div className="flex items-center space-x-2">
                                    <span className="font-medium text-blue-600 capitalize bg-blue-50 px-2 py-0.5 rounded text-sm border border-blue-100">
                                        {data.transferMode || 'Copy'}
                                    </span>
                                    {data.transferMode === 'mirror' && <span className="text-xs text-gray-500">(Sync enabled)</span>}
                                </div>
                            </div>
                            <ArrowRight className="text-gray-300" />
                            <div className="text-right">
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Schedule</p>
                                <p className="font-medium text-gray-900 capitalize">{data.schedule === 'now' ? 'Immediate Start' : data.schedule || 'Immediate'}</p>
                            </div>
                            <ArrowRight className="text-gray-300" />
                            <div className="text-right">
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Conflict Policy</p>
                                <p className="font-medium text-gray-900 capitalize">{data.conflictResolution || 'Skip'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="text-xs text-gray-400 text-center">
                By clicking Submit, you execute a <strong>{data.transferMode || 'Copy'}</strong> operation under the org's compliance rules.
            </div>
        </motion.div>
    );
};

export default ReviewStep;
