import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import React from "react";
import { FaBeer } from "react-icons/fa";

function Example() {
  return <h3>Lets go for a <FaBeer />?</h3>;
}

// Example usage inside App.jsx:
function App() {
  return (
    <div>
      <Example />
      {/* Other components or content */}
    </div>
  );
}

export default App;

