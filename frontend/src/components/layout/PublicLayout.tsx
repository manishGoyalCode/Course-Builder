import { Link, Outlet } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { Button } from '../common/Button';

export const PublicLayout = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold text-gray-900">LearnHub</span>
                    </Link>
                    <div className="flex items-center space-x-4">
                        <Link to="/admin">
                            <Button variant="secondary" size="sm">Admin Panel</Button>
                        </Link>
                    </div>
                </div>
            </header>
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
                    <p>&copy; 2024 LearnHub. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};
