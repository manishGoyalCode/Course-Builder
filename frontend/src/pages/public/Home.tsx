import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPublicCourses } from '../../api/public';
import type { Course } from '../../types';
import { Button } from '../../components/common/Button';
import { PlayCircle } from 'lucide-react';
import { Skeleton } from '../../components/common/Skeleton';

export const Home = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCourses();
    }, []);

    const loadCourses = async () => {
        try {
            const data = await getPublicCourses();
            setCourses(data);
        } catch (error) {
            console.error('Failed to load courses', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="bg-gray-50 min-h-screen">
            <div className="bg-blue-600 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Skeleton className="h-12 w-3/4 mx-auto mb-4 bg-blue-500" />
                    <Skeleton className="h-6 w-1/2 mx-auto mb-8 bg-blue-500" />
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden h-96 border border-gray-100">
                            <Skeleton className="h-48 w-full" />
                            <div className="p-6">
                                <Skeleton className="h-6 w-3/4 mb-4" />
                                <Skeleton className="h-4 w-full mb-2" />
                                <Skeleton className="h-4 w-5/6 mb-4" />
                                <Skeleton className="h-10 w-full mt-auto" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            {/* Hero Section */}
            <div className="relative bg-slate-900 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-indigo-900 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
                </div>
                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center z-10">
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-sm">
                        Master New Skills <span className="text-blue-400">Today</span>
                    </h1>
                    <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
                        Join a community of learners mastering the technologies of tomorrow. Expert-led courses, practical projects, and self-paced learning.
                    </p>
                    <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center gap-4">
                        <Link to="#courses">
                            <Button size="lg" className="w-full sm:w-auto px-8 py-4 text-base font-semibold bg-blue-500 hover:bg-blue-400 border-none shadow-lg shadow-blue-900/50 hover:shadow-blue-900/70 transition-all transform hover:-translate-y-1">
                                Explore Courses
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button size="lg" variant="secondary" className="w-full sm:w-auto mt-3 sm:mt-0 px-8 py-4 text-base bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                                Get Started
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Course Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Featured Courses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map(course => (
                        <div key={course.id} className="group flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1">
                            <div className="aspect-video bg-gray-200 relative overflow-hidden">
                                {course.imageUrl ? (
                                    <img
                                        src={course.imageUrl}
                                        alt={course.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-300">
                                        <PlayCircle className="w-16 h-16 opacity-50" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                                        Course
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
                                    {course.title}
                                </h3>
                                <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-1">
                                    {course.description}
                                </p>
                                <div className="mt-auto">
                                    <Link to={`/courses/${course.id}`} className="block">
                                        <Button className="w-full justify-between bg-gray-900 text-white hover:bg-blue-600 transition-colors shadow-md">
                                            Start Learning
                                            <PlayCircle className="w-4 h-4 ml-2" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {courses.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
                        <p className="text-gray-500 text-lg">No courses published yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
};
