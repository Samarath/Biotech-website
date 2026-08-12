import Navbar from './components/layout/Navbar'; // Adjust path if necessary
import Hero from './sections/Hero';
import Innovation from './sections/Innovation';
import Research from './sections/Research';
import Capabilities from './sections/Capabilities';
import Services from './sections/Services'; // Added
import Partners from './sections/Patners'; // Added (Check spelling of Patners.tsx in your folder)
import Impact from './sections/Impact';
import FinalCta from './sections/FinalCta';

function App() {
  return (
    <div className="bg-mist min-h-screen font-sans selection:bg-signal/30">
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Innovation />
        <Research />
        <Capabilities />
        <Services />
        <Impact />
        <FinalCta />
      </main>
    </div>
  );
}

export default App;