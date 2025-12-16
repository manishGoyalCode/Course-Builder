import { useEffect, useState } from 'react';
import { getDashboardStats } from '../../api/admin';
import { Users, BookOpen, GraduationCap, CheckCircle } from 'lucide-react';

interface DashboardStats {
    totalUsers: number;
    totalCourses: number;
    totalEnrollments: number;
    totalLessonsCompleted: number;
}

export const AdminDashboard = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadStats = async () => {
            try {
                const data = await getDashboardStats();
                setStats(data);
            } catch (err: any) {
                console.error('Failed to load stats', err);
                setError(err.response?.data?.message || err.message || 'Failed to load dashboard');
            } finally {
                setLoading(false);
            }
        };
        loadStats();
    }, []);

    if (loading) return <div>Loading dashboard...</div>;
    if (error) return <div className="text-red-600">Error: {error}</div>;
    if (!stats) return <div>No stats available.</div>;

    const cards = [
        { title: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'Total Courses', value: stats.totalCourses, icon: BookOpen, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Enrollments', value: stats.totalEnrollments, icon: GraduationCap, color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Lessons Completed', value: stats.totalLessonsCompleted, icon: CheckCircle, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {cards.map((card, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center">
                        <div className={`p-4 rounded-full ${card.bg} mr-4`}>
                            <card.icon className={`w-8 h-8 ${card.color}`} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{card.title}</p>
                            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                <div className="flex space-x-4">
                    <a href="/admin/courses/new" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                        Create New Course
                    </a>
                </div>
            </div>
        </div>
    );
};
