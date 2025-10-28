import React from 'react';
import './style.css';

function Products() {
  const products = [
    { name: "Basmati Rice (5kg)", price: "₹1200", image: "image.png" },
    { name: "Cooking Oil (1L)", price: "₹180", image: "https://5.imimg.com/data5/ANDROID/Default/2022/11/UV/UC/TW/4043949/product-jpeg-500x500.jpg" },
    { name: "Sugar Pack (1kg)", price: "₹60", image: "https://5.imimg.com/data5/SELLER/Default/2023/3/KO/IL/ZZ/148906188/white-sugar-1kg-500x500.jpg" },
    { name: "Wheat Flour (5kg)", price: "₹230", image: "https://5.imimg.com/data5/SELLER/Default/2022/2/IK/SB/QZ/106190640/wheat-flour-500x500.jpeg" },
    { name: "Toor Dal (1kg)", price: "₹150", image: "https://5.imimg.com/data5/SELLER/Default/2021/8/IM/PR/ZX/123720937/toor-dal.jpg" },
    { name: "Salt (1kg)", price: "₹25", image: "https://5.imimg.com/data5/SELLER/Default/2022/7/XG/XA/JF/6168200/iodized-salt-500x500.jpg" },
    { name: "Masala Pack", price: "₹90", image: "https://5.imimg.com/data5/SELLER/Default/2022/4/PG/HC/LH/2824127/mixed-masala-powder.jpg" },
    { name: "Tea Powder (500g)", price: "₹200", image: "https://5.imimg.com/data5/SELLER/Default/2021/3/TV/LT/PA/117409388/tea-powder.jpg" },
  ];

  return (
    <section id="products" className="products-section">
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map((product, index) => (
          <div className="product-card colorful" key={index}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Price: {product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
