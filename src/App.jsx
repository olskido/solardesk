import React, { useState } from 'react';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import ConnectScreen from './components/Dashboard/ConnectScreen';

function App() {
  const [connected, setConnected] = useState(false);
  const [showDex, setShowDex] = useState(false);
  const [light, setLight] = useState(false);

  // Balance logic
  const balance = connected ? 1248392 : 0;

  return (
    <Layout
      connected={connected}
      setConnected={setConnected}
      light={light}
      setLight={setLight}
      showDex={showDex}
      setShowDex={setShowDex}
    >
      {!connected ? (
        <ConnectScreen setConnected={setConnected} />
      ) : (
        <Dashboard balance={balance} setShowDex={setShowDex} />
      )}
    </Layout>
  );
}

export default App;
