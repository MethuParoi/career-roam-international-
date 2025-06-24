import CourseDetails from '../../../components/courses/CourseDetails';
import { getCourseById } from '../../../lib/courseOperations';

export default async function CourseDetailsPage({ params }) {
  const { slug } = params;
  
  try {
    // You'll need to implement a function to get course by slug
    // For now, using the courseId directly
    const courseId = slug; // This should be replaced with proper slug-to-ID resolution
    
    return <CourseDetails courseId={courseId} />;
  } catch (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Course Not Found</h1>
          <p className="text-gray-600">The course you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }
}
