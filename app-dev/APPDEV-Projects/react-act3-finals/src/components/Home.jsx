import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <>
    <div>
      <h1>Welcome to the KB-X1000 Documentation</h1>
      <nav>
        <ul>
           
          <li><Link to="/">Home</Link></li>
          <li><Link to="/product-overview">Product Overview</Link></li>
          <li><Link to="/specifications">Specifications</Link></li>
          <li><Link to="/in-the-box">In the Box</Link></li>
          <li><Link to="/key-features">Key Features</Link></li>
          <li><Link to="/setup-instructions">Setup Instructions</Link></li>
          <li><Link to="/troubleshooting">Troubleshooting</Link></li>
          <li><Link to="/maintenance-care">Maintenance & Care</Link></li>
          <li><Link to="/warranty-support">Warranty & Support</Link></li>
        </ul>
      </nav>
    </div>



     <img className="product" src="https://ecommerce.datablitz.com.ph/cdn/shop/products/1_2_9eeb58a1-6afb-4650-9e56-63c583a629ab_1024x.jpg?v=1676829387" alt="" />

        <img 
            className="float" 
            src="https://www.nordicgamesupply.com/sites/default/files/blackwidow_v3_2020_3d_box_front.png" 
            alt="KB-X1000" 
          />
     <img className='float2' src="https://ecommerce.datablitz.com.ph/cdn/shop/products/71-6mhvTiYL._AC_SL1500_1024x.jpg?v=1676779002" alt="" />
     <h1 className='name'>KB X1000</h1>
    </>

  );
};

export default HomePage;
