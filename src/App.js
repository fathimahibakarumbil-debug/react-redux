import React from "react";
import  Navbar  from "./components/Navbar";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from './pages/Home';
import ProductDetails from "./pages/ProductDetails";
import About from './pages/About';
import Contact from './pages/Contact';
import Products from "./pages/Products";
import Login from './pages/Login'
import Footer from "./components/Footer";
import Cart from "./pages/Cart";


function App() {
  return (
  <BrowserRouter>
  <Navbar/>
<Routes>
  <Route path="/" element={<Home />} /> 
  <Route path="/products" element={<Products/>}/>
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/login" element={<Login />} />
  <Route path="/ProductDetails/:id" element={<ProductDetails />} />

</Routes>

   <Footer/>
</BrowserRouter>
  );
}

export default App;