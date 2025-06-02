import NavBar from "./Components/NavBar.jsx";
import Contact from "./Sections/Contact.jsx";
import Experience from "./Sections/Experience.jsx";
import FeatureCards from "./Sections/FeatureCards.jsx";
import Footer from "./Sections/Footer.jsx";
import Hero from "./Sections/Hero.jsx";

import ShowCase from "./Sections/ShowCase.jsx";
import TechStack from "./Sections/TechStack.jsx";
const App = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <ShowCase />
      <FeatureCards />
      <Experience />
      <TechStack />
      <Contact />
      <Footer />
    </>
  );
};

export default App;
