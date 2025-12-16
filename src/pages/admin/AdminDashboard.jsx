import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Check, X, ShieldAlert, Clock, MoreHorizontal, User, Eye } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import DetailModal from '../../components/admin/DetailModal';

// Mock Data
const initialRequests = [
    { id: 1, user: 'John Doe', dept: 'Sales', asset: 'CRM Database', type: 'Database (Cloud SQL)', cost: '$152/mo', status: 'Pending', time: '2 hrs ago' },
    { id: 2, user: 'Jane Smith', dept: 'Marketing', asset: 'Campaign Assets', type: 'Storage (GCS)', cost: '$45/mo', status: 'Pending', time: '5 hrs ago' },
];

const AdminDashboard = () => {
    const [requests, setRequests] = useState(initialRequests);
    const [history, setHistory] = useState([]);
    const [selectedReq, setSelectedReq] = useState(null);

    const handleApprove = (id) => {
        const req = requests.find(r => r.id === id);
        if (!req) return;
        setRequests(prev => prev.filter(r => r.id !== id));
        setHistory(prev => [{ ...req, status: 'Approved', actionTime: 'Just now' }, ...prev]);
        setSelectedReq(null);
    };

    const handleReject = (id) => {
        const req = requests.find(r => r.id === id);
        if (!req) return;
        setRequests(prev => prev.filter(r => r.id !== id));
        setHistory(prev => [{ ...req, status: 'Rejected', actionTime: 'Just now' }, ...prev]);
        setSelectedReq(null);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Governance Hub</h1>
                <p className="text-gray-500">Manage approvals, users, and organizational policies.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="md:col-span-3">
                    <CardHeader>
                        <CardTitle>Approval Queue</CardTitle>
                        <CardDescription>Pending requests requiring review</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {requests.length === 0 ? (
                            <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                                <Check className="mx-auto h-8 w-8 text-green-500 mb-2" />
                                <p>All caught up! No pending requests.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <AnimatePresence>
                                    {requests.map((req) => (
                                        <motion.div
                                            key={req.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                                            onClick={() => setSelectedReq(req)}
                                        >
                                            <div className="flex items-start space-x-4">
                                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">
                                                    {req.user.charAt(0)}
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{req.asset}</h4>
                                                    <p className="text-sm text-gray-500">{req.type} • {req.cost}</p>
                                                    <div className="flex items-center space-x-2 mt-1">
                                                        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600 flex items-center">
                                                            <User className="w-3 h-3 mr-1" /> {req.user} ({req.dept})
                                                        </span>
                                                        <span className="text-xs text-gray-400 flex items-center">
                                                            <Clock className="w-3 h-3 mr-1" /> {req.time}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex space-x-2">
                                                <Button variant="ghost" size="sm" className="hidden sm:inline-flex" onClick={(e) => { e.stopPropagation(); setSelectedReq(req); }}>
                                                    <Eye className="w-4 h-4 mr-1" /> Review
                                                </Button>
                                                <Button size="sm" onClick={(e) => { e.stopPropagation(); handleApprove(req.id); }} className="bg-green-600 hover:bg-green-700 text-white">
                                                    Approve
                                                </Button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>Policy Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center space-x-3 text-sm">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="flex-1 text-gray-600">IAM Governance</span>
                            <span className="font-medium text-green-600">Active</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="flex-1 text-gray-600">Budget Quotas</span>
                            <span className="font-medium text-green-600">Oversight</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                            <span className="flex-1 text-gray-600">Compliance</span>
                            <span className="font-medium text-amber-600">Auditing</span>
                        </div>

                        <div className="pt-6 border-t border-gray-100">
                            <Button variant="outline" className="w-full justify-start text-gray-600">
                                <ShieldAlert className="w-4 h-4 mr-2" /> Audit Logs
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Audit Log / History */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Actions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-gray-100">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-medium">
                                <tr>
                                    <th className="px-4 py-3">Asset</th>
                                    <th className="px-4 py-3">User</th>
                                    <th className="px-4 py-3">Action</th>
                                    <th className="px-4 py-3">Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {history.length > 0 ? history.map(item => (
                                    <tr key={item.id} className="hover:bg-gray-50/50">
                                        <td className="px-4 py-3 font-medium text-gray-900">{item.asset}</td>
                                        <td className="px-4 py-3 text-gray-600">{item.user}</td>
                                        <td className="px-4 py-3">
                                            <span className={cn(
                                                "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize",
                                                item.status === 'Approved' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                            )}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-gray-400">{item.actionTime}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-8 text-center text-gray-400 italic">No recent history</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <DetailModal
                isOpen={!!selectedReq}
                request={selectedReq}
                onClose={() => setSelectedReq(null)}
                onApprove={() => handleApprove(selectedReq?.id)}
                onReject={() => handleReject(selectedReq?.id)}
            />
        </div>
    );
};

export default AdminDashboard;
