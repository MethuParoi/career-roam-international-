// app/page.jsx (or app/home/page.jsx)
import BlogSection from '@/components/home/home-page/BlogSection';
import CourseSection from '@/components/home/home-page/CourseSection';
import HeroSection from '@/components/home/home-page/HeroSection';
import JobSection from '@/components/home/home-page/JobSection';
import ScholarshipSection from '@/components/home/home-page/ScholarshipSection';
import VisaApplicationSection from '@/components/home/home-page/VisaApplicationSection';
import CountriesSection from '@/components/home/home-page/CountriesSection';
import QueryForm from '@/components/home/home-page/QueryForm';
import ServicesSection from '@/components/home/home-page/ServicesSection';

export default async function HomePage() {
  

  return (
    <section className="">
        <HeroSection/>
        <CountriesSection/>
        <ScholarshipSection/>
        <JobSection/>
        <VisaApplicationSection/>
        <BlogSection/>
        <CourseSection/>
        <ServicesSection/>
        <QueryForm/>
    </section>
  );
}
