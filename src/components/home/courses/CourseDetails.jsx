'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Clock, Users, Star, CheckCircle, Globe, ArrowLeft, BookOpen } from 'lucide-react';
import CourseHeader from './CourseHeader';
import CourseContent from './CourseContent';
import InstructorCard from './InstructorCard';
import FeaturesList from './FeaturesList';
import LearningOutcomes from './LearningOutcomes';
import EligibilityCard from './EligibilityCard';
import EnrollmentCard from './EnrollmentCard';
import { getCourseBySlug } from '@/lib/courseOperations';
import Loader from '@/components/ui/Loader/Loader';

export default function CourseDetailsPage() {
  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState(null);
  const params = useParams();
  const slug = params.slug;
  const router = useRouter();

  const fetchCourse = async (slug) => {
    try {
        setLoading(true);
        const courseData = await getCourseBySlug(slug);
        setCourse(courseData.documents[0]);
        setLoading(false);
    } catch (error) {
        setLoading(false);
      console.error('Error fetching course:', error);
      return null;
    }
  };

  useEffect(() => {
    fetchCourse(slug);
  }, [slug]);

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-50">
            <Loader/>
        </div>
    )
  }

  if (!loading && !course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course Not Found</h2>
          <p className="text-gray-600 mb-4">The course you're looking for doesn't exist.</p>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center px-4 py-2 bg-primary text-gray-900 rounded-lg hover:bg-primary-hover transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Course Header Component */}
      <CourseHeader 
        title={course.title}
        type={course.course_type}
        description={course.short_description}
        students={course.student_enrolled}
        rating={course.rating}
        coverImage={course.content_link}
        onBack={() => router.back()}
      />

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Content */}
            <CourseContent content={course.course_content} />

            {/* Learning Outcomes */}
            <LearningOutcomes learnings={course.learnings} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Instructor Card */}
            <InstructorCard 
              name={course.instructor_name}
              info={course.instructor_info}
              image={course.instructor_image}
            />
            
            {/* Key Features */}
            <FeaturesList features={course.key_features} />

            {/* Eligibility */}
            <EligibilityCard eligibility={course.eligibility} />

            {/* Enrollment Card */}
            <EnrollmentCard 
              contentLink={course.content_link} 
              students={course.student_enrolled}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
