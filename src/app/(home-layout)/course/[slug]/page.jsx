// app/courses/[slug]/page.jsx

import CourseDetailsPage from '@/components/home/courses/CourseDetails';

export default async function CoursePage() {
  
  
  try {
    
    return <CourseDetailsPage />;
  } catch (error) {
    console.error('Error loading course:', error);
    return <CourseDetailsPage />;
  }
}
