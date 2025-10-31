
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Courses from "./components/Courses.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navbar />
      <Hero />
      <Courses />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;