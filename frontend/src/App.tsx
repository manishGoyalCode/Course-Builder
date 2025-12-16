import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from './components/layout/AdminLayout';
import { PublicLayout } from './components/layout/PublicLayout';
import { CourseList } from './pages/admin/CourseList';
import { CourseEditor } from './pages/admin/CourseEditor';
import { Home } from './pages/public/Home';
import { CourseDetails } from './pages/public/CourseDetails';
import { LessonView } from './pages/public/LessonView';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="courses/:id" element={<CourseDetails />} />
            <Route path="lessons/:id" element={<LessonView />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/courses" replace />} />
            <Route path="courses" element={<CourseList />} />
            <Route path="courses/new" element={<CourseEditor />} />
            <Route path="courses/:id" element={<CourseEditor />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
