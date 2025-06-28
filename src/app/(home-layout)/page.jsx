// app/page.jsx (or app/home/page.jsx)
import BlogSection from '@/components/home/home-page/BlogSection';
import CourseSection from '@/components/home/home-page/CourseSection';
import HeroSection from '@/components/home/home-page/HeroSection';
import JobSection from '@/components/home/home-page/JobSection';
import ProjectsSection from '@/components/home/home-page/ProjectsSection';
import ScholarshipSection from '@/components/home/home-page/ScholarshipSection';
import VisaApplicationDetailPage from './visa-application/[slug]/page';
import VisaApplicationSection from '@/components/home/home-page/VisaApplicationSection';
import CountriesSection from '@/components/home/pick-a-study-destination/CountriesSection';
import QueryForm from '@/components/home/home-page/QueryForm';

export default async function HomePage() {
  

  return (
    <section className="container mx-auto">
        <HeroSection/>
        <CountriesSection/>
        <ScholarshipSection/>
        <JobSection/>
        <VisaApplicationSection/>
        <BlogSection/>
        <CourseSection/>
        <QueryForm/>
        {/* <ProjectsSection/> */}
    </section>
  );
}
