// app/page.jsx (or app/home/page.jsx)
import BlogSection from '@/components/home/home-page/BlogSection';
import CourseSection from '@/components/home/home-page/CourseSection';
import HeroSection from '@/components/home/home-page/HeroSection';
import ProjectsSection from '@/components/home/home-page/ProjectsSection';
import ScholarshipSection from '@/components/home/home-page/ScholarshipSection';

export default async function HomePage() {
  

  return (
    <section className="container mx-auto">
        <HeroSection/>
        <ScholarshipSection/>
        <BlogSection/>
        <CourseSection/>
        {/* <ProjectsSection/> */}
    </section>
  );
}
