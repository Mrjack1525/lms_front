import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Collections from './components/Collections';
import Events from './components/Events';
import Support from './components/Support';
import Contact from './components/Contact';
import HomeDetails from './components/HomeDetails';
import './App.css';

const Home = () => {
  return (
    <div className="app">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="background-video">
        <source
          src="/vecteezy_4k-slow-motion-of-open-book-with-blank-page-on-black_9295506.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div className="video-overlay"></div>

      <Navbar />
      <Hero />
      <HomeDetails />
      <About />
      <Collections />
      <Events />
      <Support />
      <Contact />
    </div>
  );
};

export default Home;