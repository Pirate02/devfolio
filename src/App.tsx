import CosmosCanvas from "./components/CosmosCanvas";
import PixelCursor from "./components/PixelCursor";
import Footer from "./layouts/footer/Footer";
import Navbar from "./layouts/navbar/Navbar";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
const App = () => {
  return (
    <>
      <PixelCursor />
      <CosmosCanvas />
      <main className="relative min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Hero />
          <About/>
          <Projects/>
          <Contact/>
        </div>
        <Footer />
      </main>
    </>
  );
};

export default App;
