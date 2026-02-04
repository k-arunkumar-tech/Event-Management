import Hero from '../components/home/Hero';
import AboutPreview from '../components/home/AboutPreview';
import ServicesPreview from '../components/home/ServicesPreview';
import FeaturedEvents from '../components/home/FeaturedEvents';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TestimonialsPreview from '../components/home/TestimonialsPreview';
import CTA from '../components/home/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <FeaturedEvents />
      <WhyChooseUs />
      <TestimonialsPreview />
      <CTA />
    </>
  );
};

export default Home;
