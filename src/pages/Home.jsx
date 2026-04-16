// src/pages/Home.jsx
import About from './About';
import Portfolio from './Portfolio';
import Contact from './Contact';
import Process from './Process';

/**
 * Home assembles all full-page sections in order.
 * HeroSection is rendered separately in App.js (it's always first).
 */
function Home() {
  return (
    <>
      <Portfolio />
      <About />
      <Process />
      <Contact />
    </>
  );
}

export default Home;