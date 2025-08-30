import Navbar from '@/components/Navbar';
import CasesSection from '@/components/CasesSection';
import Footer from '@/components/Footer';

export default function Cases() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <CasesSection />
      <Footer />
    </div>
  );
}