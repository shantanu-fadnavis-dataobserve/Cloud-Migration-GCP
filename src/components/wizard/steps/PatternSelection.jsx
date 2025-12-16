import { motion } from 'framer-motion';
import { Database, Server, FolderUp, ArrowRight } from 'lucide-react';
import { Card } from '../../ui/Card';
import { cn } from '../../../lib/utils';

const patterns = [
    {
        id: 'dms',
        title: 'Database Migration',
        description: 'Zero-downtime migration to Cloud SQL or AlloyDB.',
        icon: Database,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        borderColor: 'hover:border-blue-300'
    },
    {
        id: 'm4ce',
        title: 'VM Lift & Shift',
        description: 'Move VMs as-is to Compute Engine.',
        icon: Server,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        borderColor: 'hover:border-indigo-300'
    },
    {
        id: 'sts',
        title: 'Storage Transfer',
        description: 'Move huge datasets to Cloud Storage buckets.',
        icon: FolderUp,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        borderColor: 'hover:border-amber-300'
    }
];

const PatternSelection = ({ onSelect, selectedPattern }) => {
    return (
        <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="space-y-6"
        >
            <div className="text-center mb-10">
                <h2 className="text-xl font-bold text-gray-900">Choose Migration Strategy</h2>
                <p className="text-gray-500">How do you want to move your data?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {patterns.map((pattern) => {
                    const Icon = pattern.icon;
                    const isSelected = selectedPattern === pattern.id;

                    return (
                        <Card
                            key={pattern.id}
                            className={cn(
                                "relative cursor-pointer transition-all duration-300 border-2",
                                isSelected ? "border-blue-600 ring-4 ring-blue-50/50 shadow-lg scale-105" : "border-transparent hover:shadow-md bg-gray-50",
                                pattern.borderColor
                            )}
                            onClick={() => onSelect(pattern.id)}
                        >
                            <div className="p-6 text-center space-y-4">
                                <div className={cn("w-16 h-16 rounded-2xl mx-auto flex items-center justify-center transition-colors", pattern.bg)}>
                                    <Icon className={cn("w-8 h-8", pattern.color)} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{pattern.title}</h3>
                                    <p className="text-sm text-gray-500 mt-2">{pattern.description}</p>
                                </div>
                                {isSelected && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="absolute inset-x-0 bottom-4 flex justify-center"
                                    >
                                        <div className="bg-blue-600 text-white rounded-full p-1">
                                            <ArrowRight size={16} />
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </Card>
                    );
                })}
            </div>
        </motion.div>
    );
};

export default PatternSelection;
