// src/App.js
import { useEffect, useState } from 'react';
import CursorFollower from './components/CursorFollower/CursorFollower';
import Navbar from './components/Navbar/Navbar';
import HeroSection from './components/Hero/HeroSection';
import Home from './pages/Home';
import Footer from './components/Footer/Footer';
import Loader from './components/Loader/Loader';
import './styles/globals.css';

function App() {
  const [showLoader, setShowLoader] = useState(true);

  // Disable default cursor sitewide
  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => { document.body.style.cursor = 'auto'; };
  }, []);

  const handleLoaderComplete = () => {
    setShowLoader(false);
  };

  return (
    <div className="app">
      {showLoader && <Loader onComplete={handleLoaderComplete} />}
      <CursorFollower />
      <Navbar />
      <main>
        <HeroSection />
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;