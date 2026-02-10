import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FeaturedListings from "../components/FeaturedListings";
import WhyChooseUs from "../components/WhyChooseUs";
import Stats from "../components/Stats";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedListings />
      <WhyChooseUs />
      <Testimonials/>
      <Stats />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;
