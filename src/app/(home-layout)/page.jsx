// app/page.jsx (or app/home/page.jsx)
import BlogSection from '@/components/home/home-page/BlogSection';
import HeroSection from '@/components/home/home-page/HeroSection';
import ProjectsSection from '@/components/home/home-page/ProjectsSection';

export default async function HomePage() {
  

  return (
    <section className="container mx-auto">
        <HeroSection/>
        <BlogSection/>
        {/* <ProjectsSection/> */}
    </section>
  );
}
