'use client';
import { useState } from 'react';
import { Eye, Edit, Trash2, MoreVertical, Star, Users, Clock } from 'lucide-react';
import { deleteCourse } from '@/lib/courseOperations';
import EditCourseModal from './EditCourseModal';
import DeleteCourseModal from './DeleteCourseModal';
import { toast } from 'react-toastify';

export default function CourseTableRow({ course, serialNumber, onDelete, onUpdate, onRefresh }) {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: '2-digit',
      month: 'short',
      day: 'numeric'
    });
  };

  const truncateTitle = (title, maxLength) => {
    if (title.length <= maxLength) return title;
    return title.substring(0, maxLength) + '...';
  };

  const truncateInstructor = (name, maxLength = 20) => {
    if (!name || name.length <= maxLength) return name || 'Unknown';
    return name.substring(0, maxLength) + '...';
  };

  const handleView = () => {
    window.open(`/all-courses/${course.slug}`, '_blank');
  };

  const handleEdit = () => {
    setShowEditModal(true);
    setShowDropdown(false);
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
    setShowDropdown(false);
  };

  const confirmDelete = async () => {
    try {
      setLoading(true);
      await deleteCourse(course.$id);
      onDelete(course.$id);
      setShowDeleteModal(false);
    } catch (error) {
      console.error('Error deleting course:', error);
      toast.error('Failed to delete course');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCourse = (updatedCourse) => {
    onUpdate(updatedCourse);
    setShowEditModal(false);
  };

  return (
    <>
      <tr className="hover:bg-neutral-50 transition-colors">
        <td className="px-3 xl:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          {serialNumber}
        </td>
        
        <td className="px-3 xl:px-6 py-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-10 w-10 lg:h-12 lg:w-12">
              <div className="h-10 w-10 lg:h-12 lg:w-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-xs lg:text-sm font-medium text-white">
                  {course.title?.charAt(0).toUpperCase() || 'C'}
                </span>
              </div>
            </div>
            <div className="ml-3 lg:ml-4">
              <div className="text-sm font-medium text-gray-900">
                <span className="block lg:hidden" title={course.title}>
                  {truncateTitle(course.title, 10)}
                </span>
                <span className="hidden lg:block xl:hidden" title={course.title}>
                  {truncateTitle(course.title, 10)}
                </span>
                <span className="hidden xl:block">
                  {course.title}
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                {course.short_description?.substring(0, 50)}...
              </div>
            </div>
          </div>
        </td>
        
        <td className="px-3 xl:px-6 py-4 whitespace-nowrap">
          <div className="text-sm text-gray-900">
            <span className="block lg:hidden" title={course.instructor_name}>
              {truncateInstructor(course.instructor_name, 12)}
            </span>
            <span className="hidden lg:block xl:hidden" title={course.instructor_name}>
              {truncateInstructor(course.instructor_name, 18)}
            </span>
            <span className="hidden xl:block">
              {course.instructor_name || 'Unknown'}
            </span>
          </div>
        </td>
        
        <td className="px-3 xl:px-6 py-4 whitespace-nowrap">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
            course.course_type === 'Self-paced' 
              ? 'bg-primary text-gray-900'
              : course.course_type === 'Live'
              ? 'bg-secondary text-white'
              : course.course_type === 'Hybrid'
              ? 'bg-accent text-gray-900'
              : 'bg-neutral-200 text-gray-700'
          }`}>
            {course.course_type}
          </span>
        </td>
        
        <td className="hidden xl:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          <div className="flex items-center">
            <Users className="h-4 w-4 text-gray-400 mr-1" />
            {course.student_enrolled || 0}
          </div>
        </td>
        
        <td className="hidden xl:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 mr-1" />
            {course.rating || 0}/5
          </div>
        </td>
        
        <td className="px-3 xl:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
          <div className="flex items-center justify-end space-x-1 lg:space-x-2">
            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-2">
              <button
                onClick={handleView}
                className="p-2 text-secondary hover:text-secondary-hover hover:bg-secondary-50 rounded-lg transition-colors"
                title="View Course"
              >
                <Eye className="h-4 w-4" />
              </button>
              
              <button
                onClick={handleEdit}
                className="p-2 text-primary hover:text-primary-hover hover:bg-primary-50 rounded-lg transition-colors"
                title="Edit Course"
              >
                <Edit className="h-4 w-4" />
              </button>
              
              <button
                onClick={handleDelete}
                className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Course"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile Dropdown */}
            <div className="lg:hidden relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-neutral-100"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
              
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-neutral-200 z-50">
                  <div className="py-1">
                    <button
                      onClick={handleView}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-neutral-100"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Course
                    </button>
                    
                    <button
                      onClick={handleEdit}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-neutral-100"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Course
                    </button>
                    
                    <button
                      onClick={handleDelete}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Course
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </td>
      </tr>

      {/* Edit Course Modal */}
      {showEditModal && (
        <EditCourseModal
          course={course}
          onSave={handleUpdateCourse}
          onClose={() => setShowEditModal(false)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <DeleteCourseModal
          course={course}
          onConfirm={confirmDelete}
          onClose={() => setShowDeleteModal(false)}
          loading={loading}
        />
      )}
    </>
  );
}
