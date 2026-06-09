import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="mb-4 font-playfair text-5xl font-bold text-navy">404</h1>
        <p className="mb-8 font-lato text-base text-charcoal">
          The page you are looking for could not be found.
        </p>
        <Button href="/" variant="primary">
          Return Home
        </Button>
      </main>
      <Footer />
    </>
  );
}
