import React from 'react';
import Navbar from './component/Navbar';
import HeroSection from './component/Section';
import ProductCard from './component/ProductCard';
import About from './component/About';
import Contact from './component/Contact';
import './component/style.css';


function App() {
  const products = [
    { name: "Rice Bag", price: 1200, image: "https://via.placeholder.com/150" },
    { name: "Cooking Oil", price: 800, image: "https://via.placeholder.com/150" },
    { name: "Sugar Pack", price: 400, image: "https://via.placeholder.com/150" },
  ];

  return (
    <>
      <Navbar />
      <HeroSection />
      <section id="products" className="products">
        <h2>Our Products</h2>
        <div className="product-container">
          {products.map((p, i) => (
            <ProductCard key={i} name={p.name} price={p.price} image={p.image} />
          ))}
        </div>
      </section>
      <About />
      <Contact />
    </>
  );
}

export default App;
