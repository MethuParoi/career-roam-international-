"use client";
import { Button } from '@/components/ui/Navigation/Button';
import ProjectGrid from '../services/ServiceGrid';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchAllCourses } from '@/lib/courseOperations';
import CourseGrid from '../courses/CourseGrid';

export default function CourseSection() {
  const router = useRouter();
  const [course, setCourse] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      const loadCourse = async () => {
        setLoading(true);
        try {
          const data = await fetchAllCourses(3); 
          setCourse(data);
          setLoading(false);
        } catch (err) {
          console.error("Error loading course:", err);
          setError("Unable to load course at the moment.");
        }
      };
  
      loadCourse();
    }, []);

    if (loading) {
      return (
        <section className="py-16 ">
          <div className='container mx-auto px-4 max-w-7xl'>
            <Loader/>
          </div>
        </section>
      );
    }
    

    return (
      <section className="py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
              Featured
               <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Courses</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our curated selection of courses designed to enhance your skills and knowledge.
            </p>
          </div>

          {/* course Grid */}
          <CourseGrid course={course} />

          {/* View All course Button */}
          {course.length > 0 && (
            <div className="flex justify-center">
            <Button
              onClick={() => router.push("/all-courses")}
              className="self-center mt-10 bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold hover:text-gray-100 rounded-lg  transition-all duration-300 text-sm md:text-base cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              variant="default"
              size="default"
            >
              View All Courses
            </Button>
          </div>
          )}
        </div>
      </section>
    );
  
}
