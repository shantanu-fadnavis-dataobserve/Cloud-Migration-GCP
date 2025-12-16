import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { X, User, Clock, FileText, CheckCircle, ExternalLink } from 'lucide-react';

const DetailModal = ({ isOpen, onClose, request, onApprove, onReject }) => {
    if (!isOpen || !request) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900">Request Details</h3>
                            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                            {/* Header Info */}
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{request.asset}</h2>
                                    <p className="text-sm text-gray-500">ID: {request.id} • Submitted {request.time}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-700">
                                        {request.status}
                                    </span>
                                </div>
                            </div>

                            {/* User Info */}
                            <Card className="bg-gray-50 border-gray-100 p-4">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-lg">
                                        {request.user.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{request.user}</p>
                                        <p className="text-sm text-gray-500">{request.dept} Department • Data Owner</p>
                                    </div>
                                </div>
                            </Card>

                            {/* Technical Specs */}
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Migration Specs</h4>
                                    <dl className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <dt className="text-gray-500">Type:</dt>
                                            <dd className="font-medium text-gray-900">{request.type}</dd>
                                        </div>
                                        <div className="flex justify-between">
                                            <dt className="text-gray-500">Source:</dt>
                                            <dd className="font-medium text-gray-900">US-East On-Prem</dd>
                                        </div>
                                        <div className="flex justify-between">
                                            <dt className="text-gray-500">Target:</dt>
                                            <dd className="font-medium text-gray-900">us-central1 / Cloud SQL</dd>
                                        </div>
                                    </dl>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Governance</h4>
                                    <dl className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <dt className="text-gray-500">Est. Cost:</dt>
                                            <dd className="font-medium text-gray-900">{request.cost}</dd>
                                        </div>
                                        <div className="flex justify-between">
                                            <dt className="text-gray-500">Sensitivity:</dt>
                                            <dd className="font-medium text-red-600 bg-red-50 px-2 rounded">High (PII)</dd>
                                        </div>
                                        <div className="flex justify-between">
                                            <dt className="text-gray-500">Compliance:</dt>
                                            <dd className="font-medium text-green-600 flex items-center">
                                                <CheckCircle className="w-3 h-3 mr-1" /> Passed
                                            </dd>
                                        </div>
                                    </dl>
                                </div>
                            </div>

                            {/* AI Analysis Mock */}
                            <div className="bg-blue-50/50 rounded-lg p-4 border border-blue-100">
                                <h4 className="text-sm font-bold text-blue-900 flex items-center mb-2">
                                    <FileText className="w-4 h-4 mr-2" />
                                    Migration Center Analysis
                                </h4>
                                <p className="text-sm text-blue-800 leading-relaxed">
                                    This workload has low complexity. Schema conversion (Oracle to PostgreSQL) is 95% automated.
                                    Recommended instance type: <strong>db-custom-4-16384</strong>.
                                </p>
                                <button className="mt-3 text-xs font-semibold text-blue-600 flex items-center hover:underline">
                                    View full technical report <ExternalLink className="w-3 h-3 ml-1" />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end space-x-3">
                            <Button variant="outline" onClick={onReject} className="text-red-600 border-red-200 hover:bg-red-50">
                                Reject Request
                            </Button>
                            <Button onClick={onApprove} className="bg-green-600 hover:bg-green-700">
                                Approve & Provision
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default DetailModal;
