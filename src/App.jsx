import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Works from "./pages/Works";
import Home from "./pages/Home";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Nav />
        <div className="container-fluid bg-dark text-light pb-5 min-vh-100">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/works" element={<Works />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
      <Footer />
    </>
  );
}

export default App;
