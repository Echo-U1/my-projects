import React from 'react';
import { Link } from 'react-router-dom';
const Specifications = () => {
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
      <h2>Specifications</h2>
      <ul>
        <li>Switch Type: Cherry MX Red (Mechanical)</li>
        <li>Key Layout: Full-size (104 keys)</li>
        <li>Backlighting: RGB with customizable colors</li>
        <li>Connectivity: Wired (USB 2.0)</li>
        <li>Dimensions: 440 mm x 135 mm x 35 mm</li>
        <li>Weight: 1.2 kg</li>
        <li>Cable Length: 1.8 meters</li>
        <li>Additional Features: Anti-ghosting, N-key rollover, dedicated media controls</li>
      </ul>
    </div></>
  );
};

export default Specifications;
