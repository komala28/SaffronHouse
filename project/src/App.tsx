import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import {
  FeaturedDishes,
  WhyChooseUs,
  Stats,
  ChefIntro,
  OpeningHours,
} from '@/components/HomeSections';
import Menu from '@/components/Menu';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Reservation from '@/components/Reservation';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-cream-50 font-body">
      <Navbar />
      <main>
        <Hero />
        <FeaturedDishes />
        <WhyChooseUs />
        <Stats />
        <ChefIntro />
        <Menu />
        <Gallery />
        <Testimonials />
        <OpeningHours />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
