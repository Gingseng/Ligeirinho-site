import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import RequestForm from "../components/RequestForm";
import Companies from "../components/Companies";
import About from "../components/About";
import Contact from "../components/Contact";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <RequestForm />
      <Companies />
      <About />
      <Contact />
      <Testimonials />
      <Footer />
    </>
  );
}
