import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { User, Bell, Monitor, Shield, Save } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'appearance', label: 'Appearance', icon: Monitor },
        { id: 'security', label: 'Security', icon: Shield },
    ];

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-500">Manage your account preferences.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <Card className="w-full md:w-64 h-fit p-2">
                    <nav className="space-y-1">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        "w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors",
                                        activeTab === tab.id
                                            ? "bg-blue-50 text-blue-700"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    )}
                                >
                                    <Icon className={cn("mr-3 h-5 w-5", activeTab === tab.id ? "text-blue-600" : "text-gray-400")} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </Card>

                {/* Content Area */}
                <div className="flex-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeTab === 'profile' && <ProfileSettings />}
                            {activeTab === 'notifications' && <NotificationSettings />}
                            {activeTab === 'appearance' && <AppearanceSettings />}
                            {activeTab === 'security' && <SecuritySettings />}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const ProfileSettings = () => (
    <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Profile Information</h2>
        <div className="space-y-6">
            <div className="flex items-center space-x-6">
                <div className="h-20 w-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-3xl">
                    AD
                </div>
                <Button variant="outline">Change Avatar</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                    <Input defaultValue="Admin User" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                    <Input defaultValue="admin@example.com" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Job Title</label>
                    <Input defaultValue="Cloud Architect" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Department</label>
                    <Input defaultValue="Platform Engineering" />
                </div>
            </div>
            <div className="pt-4 flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Save className="w-4 h-4 mr-2" /> Save Changes
                </Button>
            </div>
        </div>
    </Card>
);

const NotificationSettings = () => (
    <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Notification Preferences</h2>
        <div className="space-y-6">
            <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wide">Email Notifications</h3>
                <div className="space-y-3">
                    {['Migration Status Changes', 'New Approval Requests', 'Weekly Summary Reports'].map((item) => (
                        <label key={item} className="flex items-center space-x-3">
                            <input type="checkbox" defaultChecked className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                            <span className="text-gray-700">{item}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wide">Push Notifications</h3>
                <div className="space-y-3">
                    {['Urgent Security Alerts', 'Maintenance Updates'].map((item) => (
                        <label key={item} className="flex items-center space-x-3">
                            <input type="checkbox" defaultChecked className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                            <span className="text-gray-700">{item}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div className="pt-4 flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Save className="w-4 h-4 mr-2" /> Save Preferences
                </Button>
            </div>
        </div>
    </Card>
);

const AppearanceSettings = () => (
    <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Appearance</h2>
        <p className="text-gray-500 mb-6">Customize how the portal looks on your device.</p>

        <div className="grid grid-cols-3 gap-4">
            {['Light', 'Dark', 'System'].map((theme) => (
                <div key={theme} className={cn(
                    "border-2 rounded-lg p-4 cursor-pointer text-center hover:bg-gray-50",
                    theme === 'Light' ? "border-blue-600 bg-blue-50" : "border-gray-200"
                )}>
                    <div className="mb-3 mx-auto w-full h-20 bg-gray-200 rounded-md overflow-hidden relative border border-gray-300">
                        {theme === 'Light' && <div className="absolute inset-0 bg-white"></div>}
                        {theme === 'Dark' && <div className="absolute inset-0 bg-gray-900"></div>}
                        {theme === 'System' && <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-900"></div>}
                    </div>
                    <span className={cn("font-medium", theme === 'Light' ? "text-blue-700" : "text-gray-700")}>{theme}</span>
                </div>
            ))}
        </div>
    </Card>
);

const SecuritySettings = () => (
    <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Security</h2>
        <div className="space-y-6">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <div>
                    <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-500">Add an extra layer of security to your account.</p>
                </div>
                <Button variant="outline" className="text-green-600 border-green-200 bg-green-50">Enabled</Button>
            </div>
            <div className="flex justify-between items-center py-3">
                <div>
                    <p className="font-medium text-gray-900">Active Sessions</p>
                    <p className="text-sm text-gray-500">Manage devices where you're currently logged in.</p>
                </div>
                <Button variant="outline">Manage Devices</Button>
            </div>
        </div>
    </Card>
);

export default Settings;
