import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HeroUIProvider } from '@heroui/system';
import './index.css';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { SiteProvider } from './context/SiteContext.jsx';
import { CartProvider } from './context/CartContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <HeroUIProvider locale="ar-EG">
        <ThemeProvider><AuthProvider><SiteProvider><CartProvider><App /></CartProvider></SiteProvider></AuthProvider></ThemeProvider>
      </HeroUIProvider>
    </BrowserRouter>
  </React.StrictMode>
);
