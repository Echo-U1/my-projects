import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './components/Home';
import ProductOverview from './components/Product';
import Specifications from './components/Specification';
import InTheBox from './components/Box';
import KeyFeatures from './components/Features';
import SetupInstructions from './components/SetupInstruct';
import Troubleshooting from './components/Troubleshoot';
import MaintenanceCare from './components/Maintenance';
import WarrantySupport from './components/Warranty';

import Footer from './Footer';

function App() {
  return (
    <>
       <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product-overview" element={<ProductOverview />} />
          <Route path="/specifications" element={<Specifications />} />
          <Route path="/in-the-box" element={<InTheBox />} />
          <Route path="/key-features" element={<KeyFeatures />} />
          <Route path="/setup-instructions" element={<SetupInstructions />} />
          <Route path="/troubleshooting" element={<Troubleshooting />} />
          <Route path="/maintenance-care" element={<MaintenanceCare />} />
          <Route path="/warranty-support" element={<WarrantySupport />} />
        </Routes>
      </div>
    </Router>
  
    <Footer></Footer>
    </>
 
  );
}

export default App;
