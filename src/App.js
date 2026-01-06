import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Features from './sections/Features';
import DashboardPreview from './sections/DashboardPreview'; 
import Pricing from './sections/Pricing';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-gray-900 bg-white dark:bg-darkbg transition-colors duration-500">
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <DashboardPreview />
        <Pricing />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;