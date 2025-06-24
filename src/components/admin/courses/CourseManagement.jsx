'use client';
import { useState, useEffect } from 'react';
import { Plus, BookOpen, Users, Star, Search, Filter } from 'lucide-react';
import CourseTable from './CourseTable';
// import AddCourseModal from '../../';
import { fetchAllCourses } from '@/lib/courseOperations';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

export default function CourseManagement() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
//   const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const router = useRouter();

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await fetchAllCourses();
      setCourses(data);
    } catch (error) {
      toast.error('Failed to load courses');
      console.error('Error loading courses:', error);
    } finally {
      setLoading(false);
    }
  };

//   const handleAddCourse = (newCourse) => {
//     setCourses(prev => [newCourse, ...prev]);
//     setShowAddModal(false);
//     toast.success('Course created successfully');
//   };

  const handleDeleteCourse = (deletedCourseId) => {
    setCourses(prev => prev.filter(course => course.$id !== deletedCourseId));
    toast.success('Course deleted successfully');
  };

  const handleUpdateCourse = (updatedCourse) => {
    setCourses(prev => prev.map(course => 
      course.$id === updatedCourse.$id ? updatedCourse : course
    ));
    toast.success('Course updated successfully');
  };

  // Filter courses based on search and type
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor_name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || course.course_type === typeFilter;
    return matchesSearch && matchesType;
  });

  const totalCourses = courses.length;
  const totalStudents = courses.reduce((sum, course) => sum + (course.student_enrolled || 0), 0);
  const avgRating = courses.length > 0 
    ? (courses.reduce((sum, course) => sum + (course.rating || 0), 0) / courses.length).toFixed(1)
    : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Management</h1>
        <p className="text-gray-600">Manage all your courses and track their performance.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-primary-50">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-900">{totalCourses}</h3>
              <p className="text-sm text-gray-600">Total Courses</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-secondary-50">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-900">{totalStudents}</h3>
              <p className="text-sm text-gray-600">Total Students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-accent-50">
              <Star className="h-6 w-6 text-accent" />
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-900">{avgRating}</h3>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-neutral-100">
              <BookOpen className="h-6 w-6 text-neutral-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-900">
                {courses.filter(c => c.course_type === 'Self-paced').length}
              </h3>
              <p className="text-sm text-gray-600">Self-paced</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="Self-paced">Self-paced</option>
              <option value="Live">Live</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Workshop">Workshop</option>
            </select>
          </div>

          {/* Add Course Button */}
          <button
            onClick={() => router.push('/admin/add-course')}
            className="inline-flex items-center px-4 py-2 bg-primary text-gray-900 font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Course
          </button>
        </div>
      </div>

      {/* Course Table */}
      <CourseTable 
        courses={filteredCourses} 
        onDeleteCourse={handleDeleteCourse}
        onUpdateCourse={handleUpdateCourse}
        onRefresh={loadCourses}
      />

      {/* Add Course Modal */}
      {/* {showAddModal && (
        <AddCourseModal
          onAddCourse={handleAddCourse}
          onClose={() => setShowAddModal(false)}
        />
      )} */}
    </div>
  );
}
