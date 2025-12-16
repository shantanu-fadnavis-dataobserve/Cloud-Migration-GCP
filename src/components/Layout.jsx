import { Link, Outlet } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Settings, LogOut, UploadCloud, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import NotificationsDropdown from './layout/NotificationsDropdown';

const Layout = () => {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <header className="bg-white shadow-sm z-10">
                <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <UploadCloud className="h-8 w-8 text-blue-600" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                            OrgMigration
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <NotificationsDropdown />
                        <div className="text-sm text-gray-500">
                            Logged in as <span className="font-medium text-gray-900">{user?.name}</span> ({user?.role})
                        </div>
                        <button onClick={logout} className="p-2 text-gray-400 hover:text-gray-600" title="Logout">
                            <LogOut className="h-5 w-5" />
                        </button>
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200">
                            {user?.avatar || 'U'}
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex flex-1 max-w-7xl mx-auto w-full">
                {/* Sidebar */}
                <aside className="w-64 py-8 hidden md:block">
                    <nav className="space-y-1">
                        <Link to="/" className="flex items-center px-4 py-2 text-gray-700 hover:bg-white hover:text-blue-600 rounded-lg transition-colors">
                            <LayoutDashboard className="h-5 w-5 mr-3" />
                            Dashboard
                        </Link>
                        <Link to="/new-migration" className="flex items-center px-4 py-2 text-gray-700 hover:bg-white hover:text-blue-600 rounded-lg transition-colors">
                            <PlusCircle className="h-5 w-5 mr-3" />
                            New Request
                        </Link>
                        <Link to="/admin" className="flex items-center px-4 py-2 text-gray-700 hover:bg-white hover:text-blue-600 rounded-lg transition-colors">
                            <ShieldAlert className="h-5 w-5 mr-3" />
                            Admin Hub
                        </Link>
                        <Link to="/settings" className="flex items-center px-4 py-2 text-gray-700 hover:bg-white hover:text-blue-600 rounded-lg transition-colors">
                            <Settings className="h-5 w-5 mr-3" />
                            Settings
                        </Link>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 py-8 px-4 md:px-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
