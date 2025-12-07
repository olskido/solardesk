import React from 'react';
import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import DexOverlay from '../Overlays/DexOverlay';
import QuickSwap from '../Overlays/QuickSwap';
import MobileNav from '../Mobile/MobileNav';
import './Layout.css';

const Layout = ({ children, connected, setConnected, light, setLight, showDex, setShowDex }) => {
  return (
    <div className={`solardesk ${light ? 'light' : ''}`}>
      <div className="container">
        <Sidebar />
        <main className="main">
          <Header 
            light={light} 
            setLight={setLight} 
            connected={connected} 
            setConnected={setConnected} 
          />
          {children}
        </main>
      </div>
      
      <Footer />
      
      <DexOverlay showDex={showDex} setShowDex={setShowDex} />
      <QuickSwap />
      <MobileNav connected={connected} setConnected={setConnected} />
    </div>
  );
};

export default Layout;
