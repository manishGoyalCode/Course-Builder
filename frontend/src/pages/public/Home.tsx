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
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                        Unlock Your Potential
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10 font-light">
                        Join thousands of learners mastering the skills of tomorrow. Expert-led courses, on your schedule.
                    </p>
                    <div className="flex justify-center space-x-4">
                        <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100 border-none px-8 py-4 text-lg shadow-lg transform hover:-translate-y-1 transition-transform">
                            Explore Courses
                        </Button>
                        <Button size="lg" variant="secondary" className="bg-blue-800 bg-opacity-30 text-white border-white hover:bg-opacity-50 px-8 py-4 text-lg">
                            Learn More
                        </Button>
                    </div>
                </div>
            </div>

            {/* Course Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Featured Courses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map(course => (
                        <div key={course.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 group">
                            <div className="aspect-video bg-gray-200 relative overflow-hidden">
                                {course.imageUrl ? (
                                    <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                                        <PlayCircle className="w-16 h-16 opacity-50" />
                                    </div>
                                )}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                                    Course
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">{course.description}</p>

                                <div className="mt-auto pt-4 border-t border-gray-50">
                                    <Link to={`/courses/${course.id}`} className="block">
                                        <Button className="w-full justify-between group-hover:bg-blue-700 transition-colors">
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
