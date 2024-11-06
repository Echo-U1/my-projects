
import { useState } from 'react'
import Shop from './Shop'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  // Sample items to pass to Shop component
  const items = [
    { id: 1, name: 'Grapes', price: 20 },
    { id: 2, name: 'Orange', price: 30 },
    { id: 3, name: 'Kiwi', price: 30 },
    { id: 4, name: 'Banana', price: 35 },
    { id: 5, name: 'Cucumber', price: 30 },
  ];

  return (
    <>
      <Shop items={items} />
    </>
  );
}

export default App;
