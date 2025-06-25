"use client";
import { Button } from '@/components/ui/Navigation/Button';
import ProjectGrid from '../project/ProjectGrid';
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
              Featured Courses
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
              className="self-center mt-10"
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
