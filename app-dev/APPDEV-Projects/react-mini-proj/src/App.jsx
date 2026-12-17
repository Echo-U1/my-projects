import { Link, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
import Product from "./components/Product";
import Profile from "./components/Profile";
import Showcase from "./components/Showcase";
import NotFound from "./components/NotFound";
import Footer from "./components/Footer";
import Resume from "./components/Resume";
import ReviewPage from "./components/Reviews";

function App() {
  return (
    <>
      <img
        className="background"
        src="https://images.squarespace-cdn.com/content/v1/613ef8a0a3de987d28d14431/1662051124297-VAO30XSO47Z7HPVSYSEV/Pokemon_SV_Worldmap.jpg?format=2500w"
        alt=""
      />
      <h1 className="Name">IMAGINE WORLDS</h1>
      <nav>
        <ul className="navbar">
          <li className="nav"><Link to="/">Home</Link></li>
          <li className="nav"><Link to="/about">About Us</Link></li>
          <li className="nav"><Link to="/showcase">Showcase</Link></li>
          <li className="nav"><Link to="/products">Products</Link></li>
          <li className="nav"><Link to="/company">Company</Link></li>
          <li className="nav"><Link to="/review">Reviews</Link></li>
        </ul>
      </nav>

      {/* Application Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="/company" element={<Profile />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/company/:teamid" element={<Resume />} />
        <Route path="/products">
          <Route index element={<Products />} />
          <Route path=":productid" element={<Product />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
