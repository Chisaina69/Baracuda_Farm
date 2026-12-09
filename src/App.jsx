import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Products from "./components/Products";
import WhyUs from "./components/WhyUs";
import About from "./components/About";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Products />
        <WhyUs />
        <About />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
