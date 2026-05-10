import Hero from '../components/Hero';
import About from '../components/About';
import Stats from '../components/Stats';
import Menu from '../components/Menu';
import Testimonials from '../components/Testimonials';
import Reservation from '../components/Reservation';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stats />
      <Menu />
      <Testimonials />
      <Reservation />
    </>
  );
}
