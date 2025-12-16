import { ArrowRight, Database, Server, FileText, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', volume: 10 },
    { name: 'Feb', volume: 25 },
    { name: 'Mar', volume: 45 },
    { name: 'Apr', volume: 80 },
    { name: 'May', volume: 120 },
    { name: 'Jun', volume: 170 },
    { name: 'Jul', volume: 240 },
];

const Dashboard = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, here's what's happening with your data.</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none shadow-lg">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-blue-100 font-medium">Active Migrations</p>
                                <h3 className="text-4xl font-bold mt-2">2</h3>
                            </div>
                            <div className="p-2 bg-white/20 rounded-lg">
                                <Server className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <div className="mt-6 flex items-center text-sm text-blue-100">
                            <Clock className="w-4 h-4 mr-1" />
                            <span>Est. completion: 2 days</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 font-medium">Data Moved (TB)</p>
                                <h3 className="text-4xl font-bold text-gray-900 mt-2">1.2</h3>
                            </div>
                            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                <Database className="h-6 w-6" />
                            </div>
                        </div>
                        <div className="mt-6">
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">45% of total org data</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 font-medium">Pending Approval</p>
                                <h3 className="text-4xl font-bold text-gray-900 mt-2">1</h3>
                            </div>
                            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                                <FileText className="h-6 w-6" />
                            </div>
                        </div>
                        <div className="mt-6 flex items-center text-sm text-amber-600 font-medium">
                            <span>Action required by Admin</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart Section */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Data Gravity Trend</CardTitle>
                        <CardDescription>Volume migrated to GCP over time</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f0f0f0" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="volume" stroke="#2563EB" fillOpacity={1} fill="url(#colorVolume)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Latest status updates</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-start space-x-4">
                                    <div className={`mt-1 h-2 w-2 rounded-full ${i === 1 ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Customer DB Shard #{i}</p>
                                        <p className="text-xs text-gray-500">
                                            {i === 1 ? 'Cutover completed successfully.' : 'Replication lag: < 2s'}
                                        </p>
                                        <p className="text-[10px] text-gray-400 mt-1">2 hours ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-4 border-t border-gray-100">
                            <Link to="/history" className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center">
                                View full history <ArrowRight className="w-4 h-4 ml-1" />
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
