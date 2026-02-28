import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const App = () => {
  return (
    <div className="bg-zinc-950 h-full text-zinc-100">
      <div className="max-w-7xl mx-auto w-full">
        <Navbar />
        <Hero />
      </div>
    </div>
  );
};

export default App;
