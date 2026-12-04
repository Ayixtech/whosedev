import Hero from '../components/Hero';
import Intro from '../components/sections/Intro';
import Facts from '../components/sections/Facts';
import Features from '../components/sections/Features';
import LocalCloud from '../components/sections/LocalCloud';
import Journey from '../components/sections/Journey';
import Products from '../components/sections/Products';
import Languages from '../components/sections/Languages';
import GettingStarted from '../components/sections/GettingStarted';
import Faq from '../components/sections/Faq';
import FinalCta from '../components/sections/FinalCta';
import Contact from '../components/sections/Contact';
import FeatureStory from '../components/sections/FeatureStory';

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Intro /><FeatureStory /><LocalCloud /><Journey /><Facts /><Products />
        <Languages /><GettingStarted /><FinalCta /><Faq /><Contact />
      </main>
    </>
  );
}
