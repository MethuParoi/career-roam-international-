// components/courses/EnrollmentCard.jsx
import { Globe } from 'lucide-react';

export default function EnrollmentCard({ contentLink, students }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Enroll Now</h3>
          <span className="text-sm text-gray-500">{students} students</span>
        </div>
        
        {contentLink && (
          <a
            href={contentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center px-4 py-3 bg-primary text-gray-900 font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            <Globe className="h-4 w-4 mr-2" />
            Access Course
          </a>
        )}
        
        <p className="text-xs text-gray-500 text-center">
          Self-paced learning with lifetime access
        </p>
      </div>
    </div>
  );
}
