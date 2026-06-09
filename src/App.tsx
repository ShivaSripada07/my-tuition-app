import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Qualifications from './components/Qualifications';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import WhyChooseMe from './components/WhyChooseMe';
import TuitionDetails from './components/TuitionDetails';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
const [darkMode, setDarkMode] = useState(
  () => window.matchMedia('(prefers-color-scheme: dark)').matches
);

useEffect(() => {
  document.documentElement.classList.toggle('dark', darkMode);
}, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero />
      <About />
      <Qualifications />
      <Experience />
      <Achievements />
      <WhyChooseMe />
      <TuitionDetails />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
