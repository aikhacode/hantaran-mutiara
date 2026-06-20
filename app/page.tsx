import JsonLd from '@/components/JsonLd';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ServiceCards from '@/components/ServiceCards';
import Gallery from '@/components/Gallery';
import Pricing from '@/components/Pricing';
import ContactForm from '@/components/ContactForm';
import MapLocation from '@/components/MapLocation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <JsonLd />
      <Navbar />
      <Hero />
      <ServiceCards />
      <Gallery />
      <Pricing />
      <ContactForm />
      <MapLocation />
      <Footer />
    </main>
  );
}
