import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Leaflet CSS is imported in MapView.jsx
// but let's make sure it's globally available if needed
import 'leaflet/dist/leaflet.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
