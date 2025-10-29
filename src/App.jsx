import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

export default function App(){
  return (
    <div className="min-h-screen text-white bg-brand1">
      <Header />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
