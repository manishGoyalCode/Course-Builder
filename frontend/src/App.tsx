import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { PublicLayout } from './components/layout/PublicLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { Home } from './pages/public/Home';
import { CourseDetails } from './pages/public/CourseDetails';
import { LessonView } from './pages/public/LessonView';
import { Login } from './pages/auth/Login';
import { Signup } from './pages/auth/Signup';
import { Dashboard } from './pages/student/Dashboard';
import { CourseList } from './pages/admin/CourseList';
import { CourseEditor } from './pages/admin/CourseEditor';
import { AdminDashboard } from './pages/admin/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="courses/:id" element={<CourseDetails />} />
          <Route path="courses/:courseId/lessons/:lessonId" element={<LessonView />} />
        </Route>

        {/* Student Routes (Protected) */}
        <Route element={<ProtectedRoute allowedRoles={['USER', 'ADMIN']} />}>
          <Route element={<PublicLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Route>

        {/* Admin Routes (Protected) */}
        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="courses" element={<CourseList />} />
            <Route path="courses/new" element={<CourseEditor />} />
            <Route path="courses/:id/edit" element={<CourseEditor />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
