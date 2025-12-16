import { motion } from 'framer-motion';
import { Input } from '../../ui/Input';
import { Card } from '../../ui/Card';
import { RefreshCw, Copy, Calendar, Settings2 } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { useState } from 'react';
import Tooltip from '../../ui/Tooltip';

const ConfigurationForm = ({ data, onChange }) => {
    const [showAdvanced, setShowAdvanced] = useState(false);

    const modes = [
        {
            id: 'copy',
            title: 'One-time Copy',
            desc: 'Transfer data once. Best for archival or static assets.',
            icon: Copy
        },
        {
            id: 'mirror',
            title: 'Continuous Mirror',
            desc: 'Keep source/dest in sync. Best for live migrations.',
            icon: RefreshCw
        }
    ];

    return (
        <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="max-w-3xl mx-auto space-y-6"
        >
            <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Transfer Mode</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {modes.map((mode) => {
                        const Icon = mode.icon;
                        const isSelected = data.transferMode === mode.id;
                        return (
                            <div
                                key={mode.id}
                                onClick={() => onChange('transferMode', mode.id)}
                                className={cn(
                                    "cursor-pointer border-2 rounded-xl p-4 flex items-start space-x-4 transition-all",
                                    isSelected ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                                )}
                            >
                                <div className={cn("p-2 rounded-lg", isSelected ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500")}>
                                    <Icon size={20} />
                                </div>
                                <div>
                                    <div className="flex items-center mb-1">
                                        <h4 className={cn("font-semibold", isSelected ? "text-blue-900" : "text-gray-900")}>{mode.title}</h4>
                                        {mode.id === 'mirror' && (
                                            <div className="ml-2">
                                                <Tooltip content="Requires continuous network connectivity." />
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">{mode.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Card>

            <Card className="p-6 space-y-6">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Target Configuration</h3>
                    <p className="text-sm text-gray-500">Where should the data land?</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Target Region</label>
                        <select
                            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                            value={data.targetRegion || 'us-central1'}
                            onChange={(e) => onChange('targetRegion', e.target.value)}
                        >
                            <option value="us-central1">us-central1 (Iowa)</option>
                            <option value="us-east1">us-east1 (S. Carolina)</option>
                            <option value="europe-west1">europe-west1 (Belgium)</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Destination Name</label>
                        <Input
                            placeholder="e.g. prod-db-replica-01"
                            value={data.targetName || ''}
                            onChange={(e) => onChange('targetName', e.target.value)}
                        />
                    </div>
                </div>
            </Card>

            <div className="pt-2">
                <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="flex items-center text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                >
                    <Settings2 className="w-4 h-4 mr-2" />
                    {showAdvanced ? 'Hide Advanced Options' : 'Show Advanced Options'}
                </button>

                {showAdvanced && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-4 space-y-4"
                    >
                        <Card className="p-6 bg-gray-50 border-gray-200">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-2 block">Scheduling</label>
                                    <div className="flex items-center space-x-2 bg-white p-2 border border-gray-300 rounded-md">
                                        <Calendar className="text-gray-400 w-4 h-4" />
                                        <select
                                            className="bg-transparent text-sm w-full outline-none"
                                            value={data.schedule || 'now'}
                                            onChange={(e) => onChange('schedule', e.target.value)}
                                        >
                                            <option value="now">Start Immediately</option>
                                            <option value="off-peak">Next Off-Peak Window (12 AM - 4 AM)</option>
                                            <option value="weekend">Next Weekend</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-2 block">Conflict Resolution</label>
                                    <select
                                        className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none"
                                        value={data.conflictResolution || 'skip'}
                                        onChange={(e) => onChange('conflictResolution', e.target.value)}
                                    >
                                        <option value="skip">Skip existing files/rows</option>
                                        <option value="overwrite">Overwrite destination</option>
                                        <option value="version">Create new version</option>
                                    </select>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default ConfigurationForm;
