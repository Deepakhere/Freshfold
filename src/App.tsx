import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import WhyUs from './components/WhyUs';
import Pricing from './components/Pricing';
import ScheduleForm from './components/ScheduleForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <WhyUs />
      <Pricing />
      <ScheduleForm />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
