import React from 'react';
import { Link } from 'react-router-dom';
const SetupInstructions = () => {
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
      <h2>Setup Instructions</h2>
      <h3>Unboxing</h3>
      <p>Carefully remove the keyboard and accessories from the box.</p>
      <h3>Connecting the Keyboard</h3>
      <p>Plug the USB cable into an available USB port...</p>
      <h3>Software Installation (Optional)</h3>
      <p>Download the configuration software...</p>
    </div></>
  );
};

export default SetupInstructions;
