import React from 'react';
import { createRoot } from 'react-dom/client'; 
import App from './App';
import './Pokéstyle.css'; 


const rootElement = document.getElementById('root') || document.createElement('div');

if (!document.getElementById('root')) {
  rootElement.id = 'root'; 
  document.body.appendChild(rootElement); 
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
