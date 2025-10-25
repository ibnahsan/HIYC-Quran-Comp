import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Speakers from "./components/Speakers";
import Tickets from "./components/Tickets";
import Stall from "./components/Stall";
import Sponsors from "./components/Sponsors";
import Shop from "./components/Shop";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Speakers />
        <Tickets />
        <Stall />
        <Sponsors />
        <Shop />
      </main>
      <Footer />
    </div>
  );
}
