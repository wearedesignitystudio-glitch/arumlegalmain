import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import PracticeAreas from '@/components/sections/PracticeAreas';
import AboutSnippet from '@/components/sections/AboutSnippet';
import CTA from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <PracticeAreas />
        <AboutSnippet />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
