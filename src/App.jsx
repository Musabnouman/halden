import useSmoothScroll from './components/useSmoothScroll.js';
import Header from './sections/Header.jsx';
import Hero from './sections/Hero.jsx';
import ProjectIndex from './sections/ProjectIndex.jsx';
import Featured from './sections/Featured.jsx';
import Studio from './sections/Studio.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';

export default function App() {
  useSmoothScroll();
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ProjectIndex />
        <Featured />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
