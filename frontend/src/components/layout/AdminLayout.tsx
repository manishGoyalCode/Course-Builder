import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLayout = () => {
    const location = useLocation();
    const { logout } = useAuth();

    const isActive = (path: string) => {
        return location.pathname.startsWith(path) ? "bg-gray-700 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white";
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="w-64 bg-gray-800 flex-shrink-0">
                <div className="h-16 flex items-center px-6 bg-gray-900">
                    <h1 className="text-xl font-bold text-white">Course Admin</h1>
                </div>
                <nav className="p-4 space-y-2">
                    <Link to="/admin" className={`flex items-center px-4 py-3 rounded-md transition-colors ${isActive('/admin')}`}>
                        <LayoutDashboard className="w-5 h-5 mr-3" />
                        Dashboard
                    </Link>
                    <Link to="/admin/courses" className={`flex items-center px-4 py-3 rounded-md transition-colors ${isActive('/admin/courses')}`}>
                        <BookOpen className="w-5 h-5 mr-3" />
                        Courses
                    </Link>
                    <div className="pt-8">
                        <div className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">System</div>
                        {/* <a href="#" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md">
                            <Settings className="w-5 h-5 mr-3" />
                            Settings
                        </a> */}
                        <button onClick={logout} className="w-full flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md text-left">
                            <LogOut className="w-5 h-5 mr-3" />
                            Logout
                        </button>
                    </div>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto">
                <main className="p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
