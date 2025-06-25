"use client";
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchAllCourses } from '@/lib/courseOperations';
import CourseGrid from '@/components/home/courses/CourseGrid';

export default function CourseSection() {
  try {
    const [course, setCourse] = useState([]);
    const [loading, setLoading] = useState(false);
  
    // Fetch blogs from the server
    useEffect(() => {
          const loadCourse = async () => {
            setLoading(true);
            try {
              const data = await fetchAllCourses(); 
              setCourse(data);
              setLoading(false);
            } catch (err) {
              console.error("Error loading course:", err);
              setError("Unable to load course at the moment.");
            }
          };
      
          loadCourse();
        }, []);
  
    if (!loading && course.length === 0) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No course Found</h2>
            <p className="text-gray-600">It seems there are no course available at the moment.</p>
          </div>
        </section>
      );
    }
    if (loading) {
      return (
        <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
          <Loader/>
        </section>
      );
    }

    return (
      <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
        <div className="">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              All Courses
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
             Explore our curated selection of courses designed to enhance your skills and knowledge.
            </p>
          </div>

          {/* course Grid */}
          <CourseGrid course={course} />

          
        </div>
      </section>
    );
  } catch (error) {
    console.error('Error in courseSection:', error);
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">All Courses</h2>
          <p className="text-red-500">Error loading course. Please try again later.</p>
        </div>
      </section>
    );
  }
}
