import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Folder, Server, ChevronRight, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../ui/Card';
import { cn } from '../../../lib/utils';

const mockTreeData = [
    {
        id: 'dept-sales',
        name: 'Sales Dept',
        type: 'folder',
        children: [
            { id: 'db-crm', name: 'CRM Database (Oracle)', type: 'database', size: '2.5 TB' },
            { id: 'vm-sales-web', name: 'Sales Web Server', type: 'vm', size: '4 vCPU' },
        ]
    },
    {
        id: 'dept-marketing',
        name: 'Marketing Dept',
        type: 'folder',
        children: [
            { id: 'store-campaigns', name: 'Campaign Assets', type: 'storage', size: '50 TB' },
        ]
    },
    {
        id: 'dept-hr',
        name: 'HR Dept',
        type: 'folder',
        children: [
            { id: 'db-employees', name: 'Employee Records', type: 'database', size: '120 GB' },
        ]
    }
];

const TreeNode = ({ node, level = 0, onSelect, selectedId }) => {
    const [isOpen, setIsOpen] = useState(true);
    const isFolder = node.type === 'folder';
    const Icon = node.type === 'database' ? Database : node.type === 'storage' ? Folder : node.type === 'vm' ? Server : Folder;

    return (
        <div className="select-none">
            <div
                className={cn(
                    "flex items-center py-2 px-3 rounded-md cursor-pointer transition-colors hover:bg-blue-50",
                    selectedId === node.id && "bg-blue-100 border border-blue-200"
                )}
                style={{ paddingLeft: `${level * 1.5 + 0.75}rem` }}
                onClick={() => {
                    if (isFolder) setIsOpen(!isOpen);
                    else onSelect(node);
                }}
            >
                {isFolder ? (
                    <span className="mr-2 text-gray-400">
                        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </span>
                ) : (
                    <span className="w-4 mr-2" /> // Spacer
                )}

                <Icon className={cn("mr-2 h-4 w-4", isFolder ? "text-blue-500" : "text-gray-500")} />
                <span className={cn("text-sm font-medium", selectedId === node.id ? "text-blue-700" : "text-gray-700")}>
                    {node.name}
                </span>

                {!isFolder && node.size && (
                    <span className="ml-auto text-xs text-gray-400 border border-gray-200 px-2 py-0.5 rounded-full">
                        {node.size}
                    </span>
                )}
            </div>

            {isFolder && isOpen && node.children && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden"
                >
                    {node.children.map(child => (
                        <TreeNode key={child.id} node={child} level={level + 1} onSelect={onSelect} selectedId={selectedId} />
                    ))}
                </motion.div>
            )}
        </div>
    );
};

const ScopeSelection = ({ onSelect, selectedData }) => {
    return (
        <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="space-y-4"
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[500px]">
                {/* Left: Discovery Tree */}
                <Card className="md:col-span-1 border-gray-200 shadow-sm flex flex-col">
                    <CardHeader className="pb-3 border-b border-gray-100 bg-gray-50/50">
                        <CardTitle className="text-base">Discovered Assets</CardTitle>
                        <CardDescription>Select data to migrate</CardDescription>
                    </CardHeader>
                    <div className="p-2 overflow-y-auto flex-1">
                        {mockTreeData.map(node => (
                            <TreeNode key={node.id} node={node} onSelect={onSelect} selectedId={selectedData?.id} />
                        ))}
                    </div>
                </Card>

                {/* Right: Asset Details */}
                <Card className="md:col-span-2 border-gray-200 shadow-lg bg-white/80 backdrop-blur flex flex-col justify-center items-center text-center p-6">
                    {selectedData ? (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="space-y-4 max-w-md"
                        >
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                {selectedData.type === 'database' ? <Database size={40} className="text-blue-600" /> :
                                    selectedData.type === 'storage' ? <Folder size={40} className="text-blue-600" /> :
                                        <Server size={40} className="text-blue-600" />}
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">{selectedData.name}</h2>
                            <div className="grid grid-cols-2 gap-4 text-left bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Type</p>
                                    <p className="font-medium text-gray-900 capitalize">{selectedData.type}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Size</p>
                                    <p className="font-medium text-gray-900">{selectedData.size || 'Unknown'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Source</p>
                                    <p className="font-medium text-gray-900">On-Premise (US-East)</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Owners</p>
                                    <p className="font-medium text-gray-900">Dept. Admin</p>
                                </div>
                            </div>
                            <div className="bg-green-50 text-green-700 text-sm px-4 py-2 rounded-lg border border-green-200">
                                Ready for assessment
                            </div>
                        </motion.div>
                    ) : (
                        <div className="text-gray-400">
                            <Database className="w-16 h-16 mx-auto mb-4 opacity-20" />
                            <p className="text-lg font-medium">Select an asset from the tree to begin</p>
                        </div>
                    )}
                </Card>
            </div>
        </motion.div>
    );
};

export default ScopeSelection;
