// app/page.jsx (or app/home/page.jsx)
import HeroSection from '@/components/home/home-page/HeroSection';
import CountriesSection from '@/components/home/home-page/CountriesSection';
import TestimonialsSection from '@/components/home/home-page/TestimonialsSection';
import PersonalizationQuizBanner from '@/components/home/home-page/PersonalizationQuizBanner';
import OpportunitiesSection from '@/components/home/home-page/OpportunitiesSection';
import QueryForm from '@/components/home/home-page/QueryForm';

export default async function HomePage() {
  return (
    <section className="">
      <HeroSection />
      <CountriesSection />
      <TestimonialsSection />
      <PersonalizationQuizBanner />
      <OpportunitiesSection />
      <QueryForm />
    </section>
  );
}
