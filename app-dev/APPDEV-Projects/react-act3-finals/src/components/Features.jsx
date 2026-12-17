import React from 'react';
import { Link } from 'react-router-dom';
const KeyFeatures = () => {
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
    <div>
      <h2>Key Features</h2>
      <ul>
        <li>Customizable RGB Backlighting</li>
        <li>Mechanical Switches (Cherry MX Red)</li>
        <li>Programmable Keys</li>
        <li>Anti-Ghosting & N-Key Rollover</li>
        <li>Dedicated Media Controls</li>
      </ul>
    </div>
     </>

  );
};

export default KeyFeatures;
