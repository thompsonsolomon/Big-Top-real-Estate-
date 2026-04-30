import './index.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProperties } from './components/FeaturedProperties';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-background text-text-primary">
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <WhyChooseUs />
      <CTA />
      <Footer />
    </div>
  );
}
