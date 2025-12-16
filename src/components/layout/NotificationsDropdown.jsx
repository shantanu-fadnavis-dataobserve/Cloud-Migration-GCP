import { useState, useRef, useEffect } from 'react';
import { Bell, CheckCircle, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

const notifications = [
    { id: 1, title: 'Migration Complete', msg: 'CRM Database has been fully migrated.', time: '2m ago', type: 'success' },
    { id: 2, title: 'New Asset Discovered', msg: 'SharePoint Server identified in scan.', time: '1h ago', type: 'info' },
    { id: 3, title: 'Approval Required', msg: 'Marketing Cluster needs review.', time: '3h ago', type: 'warning' },
];

const NotificationsDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const hasUnread = notifications.length > 0;

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
                <Bell className="h-5 w-5" />
                {hasUnread && (
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                )}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 origin-top-right"
                    >
                        <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="font-semibold text-gray-900">Notifications</h3>
                            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">Mark all read</button>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                            {notifications.length > 0 ? notifications.map((notif) => (
                                <div key={notif.id} className="px-4 py-3 hover:bg-gray-50 flex items-start space-x-3 cursor-pointer">
                                    <div className={cn(
                                        "w-2 h-2 mt-1.5 rounded-full flex-shrink-0",
                                        notif.type === 'success' ? "bg-green-500" : notif.type === 'warning' ? "bg-amber-500" : "bg-blue-500"
                                    )} />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 leading-none mb-1">{notif.title}</p>
                                        <p className="text-xs text-gray-500 leading-snug">{notif.msg}</p>
                                        <p className="text-[10px] text-gray-400 mt-1">{notif.time}</p>
                                    </div>
                                </div>
                            )) : (
                                <div className="p-8 text-center text-gray-400">
                                    <p className="text-sm">No new notifications</p>
                                </div>
                            )}
                        </div>
                        <div className="p-2 border-t border-gray-50">
                            <Button variant="ghost" className="w-full text-xs h-8 text-gray-500">View History</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationsDropdown;
