import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Identity from '../components/Identity';
import ArchiveHolds from '../components/ArchiveHolds';
import Pillars from '../components/Pillars';
import VisualLanguage from '../components/VisualLanguage';
import Archive from '../components/Archive';
import Mirror from '../components/Mirror';
import Voice from '../components/Voice';
import CounterArchive from '../components/CounterArchive';
import RuleWall from '../components/RuleWall';
import LatestArchive from '../components/LatestArchive';
import Footer from '../components/Footer';
import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Home() {
  useEffect(() => {
    // Refresh ScrollTrigger after a slight delay to ensure all DOM elements are painted
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
    
    const handleLoader = () => {
      setTimeout(() => ScrollTrigger.refresh(), 100);
    };
    window.addEventListener('loaderFinished', handleLoader);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('loaderFinished', handleLoader);
    };
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <Identity />
      <ArchiveHolds />
      <Pillars />
      <VisualLanguage />
      <Archive />
      <Mirror />
      <Voice />
      <CounterArchive />
      <RuleWall />
      <LatestArchive />
      <Footer />
    </>
  );
}
