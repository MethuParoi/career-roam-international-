'use client';
import { useState } from 'react';
import CourseTableRow from './CourseTableRow';

export default function CourseTable({ courses, onDeleteCourse, onUpdateCourse, onRefresh }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [coursesPerPage] = useState(10);

  // Pagination logic
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = courses.slice(indexOfFirstCourse, indexOfLastCourse);
  const totalPages = Math.ceil(courses.length / coursesPerPage);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
      {/* Table Header */}
      <div className="px-4 sm:px-6 py-4 border-b border-neutral-200 bg-neutral-50">
        <h2 className="text-lg font-semibold text-gray-900">Course Management</h2>
      </div>

      {/* Mobile Card View (Hidden on larger screens) */}
      <div className="block lg:hidden">
        {currentCourses.map((course, index) => (
          <div key={course.$id} className="border-b border-neutral-200 p-4">
            <div className="flex items-start space-x-3">
              {/* Mobile Course Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-900 truncate">
                    {course.title}
                  </h3>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    course.course_type === 'Self-paced' 
                      ? 'bg-primary text-gray-900' 
                      : 'bg-secondary text-white'
                  }`}>
                    {course.course_type}
                  </span>
                </div>
                
                <p className="text-xs text-gray-600 mb-2">By {course.instructor_name}</p>
                <p className="text-xs text-gray-500 mb-2">{course.short_description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>👥 {course.student_enrolled || 0}</span>
                    <span>⭐ {course.rating || 0}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => window.open(`/courses/${course.slug}`, '_blank')}
                      className="p-1.5 text-secondary hover:text-secondary-hover hover:bg-secondary-50 rounded"
                      title="View"
                    >
                      👁️
                    </button>
                    <button
                      onClick={() => {/* Handle edit */}}
                      className="p-1.5 text-primary hover:text-primary-hover hover:bg-primary-50 rounded"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => onDeleteCourse(course.$id)}
                      className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tablet and Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="px-3 xl:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                SNo.
              </th>
              <th className="px-3 xl:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Course
              </th>
              <th className="px-3 xl:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Instructor
              </th>
              <th className="px-3 xl:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="hidden xl:table-cell px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Students
              </th>
              <th className="hidden xl:table-cell px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rating
              </th>
              <th className="px-3 xl:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {currentCourses.map((course, index) => (
              <CourseTableRow
                key={course.$id}
                course={course}
                serialNumber={indexOfFirstCourse + index + 1}
                onDelete={() => onDeleteCourse(course.$id)}
                onUpdate={onUpdateCourse}
                onRefresh={onRefresh}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {courses.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-gray-500">No courses found.</p>
        </div>
      )}

      {/* Responsive Pagination */}
      {totalPages > 1 && (
        <div className="px-4 sm:px-6 py-4 border-t border-neutral-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
            <div className="text-sm text-gray-700 text-center sm:text-left">
              Showing {indexOfFirstCourse + 1} to {Math.min(indexOfLastCourse, courses.length)} of {courses.length} courses
            </div>
            <div className="flex items-center justify-center space-x-1 sm:space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-2 sm:px-3 py-1 text-sm border border-neutral-200 rounded hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Prev
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                .map((page, index, array) => (
                  <div key={page} className="flex items-center">
                    {index > 0 && array[index - 1] !== page - 1 && (
                      <span className="px-1 sm:px-2 text-gray-400 text-xs sm:text-sm">...</span>
                    )}
                    <button
                      onClick={() => setCurrentPage(page)}
                      className={`px-2 sm:px-3 py-1 text-sm border rounded ${
                        currentPage === page
                          ? 'bg-primary text-gray-900 border-primary'
                          : 'border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      {page}
                    </button>
                  </div>
                ))}
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-2 sm:px-3 py-1 text-sm border border-neutral-200 rounded hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
