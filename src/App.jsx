import "./App.css";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";

function App() {
  return (
    <div className="relative">
      <Nav></Nav>
      <Hero></Hero>
      <Footer></Footer>
    </div>
  );
}

export default App;
