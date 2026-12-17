import React from "react";
import Pokemon from "./Pokemon";
import Footer from "./Footer";
import ErrorBoundary from "./ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <h1>Pokédex</h1>
        <Pokemon />
      </div>
      <Footer />
    </ErrorBoundary>
  );
}

export default App;