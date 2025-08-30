import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import PackagesSection from '@/components/PackagesSection';
import CasesSection from '@/components/CasesSection';
import VideoSection from '@/components/VideoSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PackagesSection />
      <CasesSection />
      <VideoSection />
      <CTASection />
      <Footer />
    </div>
  );
}