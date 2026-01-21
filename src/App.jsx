import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Works from "./pages/Works";
import Home from "./pages/Home";
import Nav from "./components/Nav";

function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <div className="container-fluid bg-dark text-light pb-5 min-vh-100">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/works" element={<Works />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
