'use client';
import { AlertTriangle, X } from 'lucide-react';

export default function DeleteCourseModal({ course, onConfirm, onClose, loading = false }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <h2 className="ml-3 text-xl font-semibold text-gray-900">Confirm Delete</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
            disabled={loading}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-4">
            <p className="text-gray-600 mb-4">
              Are you sure you want to delete the course <strong>"{course?.title}"</strong>? 
            </p>
            
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <h4 className="text-sm font-medium text-red-800 mb-2">This action will:</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Permanently remove the course from the system</li>
                <li>• Delete the associated instructor image (if any)</li>
                <li>• Remove all course content and metadata</li>
                <li>• This action cannot be undone</li>
              </ul>
            </div>

            {course?.student_enrolled > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-amber-800">
                  <strong>Warning:</strong> This course has {course.student_enrolled} enrolled student{course.student_enrolled !== 1 ? 's' : ''}. 
                  Deleting it may affect their learning progress.
                </p>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-end space-x-4">
            <button
              onClick={onClose}
              disabled={loading}
              className="px-6 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="px-6 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Deleting...
                </>
              ) : (
                'Delete Course'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
