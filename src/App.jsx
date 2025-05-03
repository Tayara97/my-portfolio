import NavBar from "./Components/NavBar.jsx";
import Experience from "./Sections/Experience.jsx";
import FeatureCards from "./Sections/FeatureCards.jsx";
import Hero from "./Sections/Hero.jsx";

import ShowCase from "./Sections/ShowCase.jsx";
const App = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <ShowCase />
      <FeatureCards />
      <Experience />
    </>
  );
};

export default App;
