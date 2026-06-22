import './styles/global.css';

import Navbar      from './components/layout/Navbar';
import Footer      from './components/layout/Footer';
import Hero        from './components/sections/Hero';
import Services    from './components/sections/Services';
import Process     from './components/sections/Process';
import Stats       from './components/sections/Stats';
import About       from './components/sections/About';
import Team        from './components/sections/Team';
import Portfolio   from './components/sections/Portfolio';
import Pricing     from './components/sections/Pricing';
import Testimonials from './components/sections/Testimonials';
import Contact     from './components/sections/Contact';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <Stats />
      <About />
      <Team />
      <Portfolio />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
