import React from 'react';
import './MobileNav.css';

const MobileNav = ({ connected, setConnected }) => {
    const balance = connected ? 1248392 : 0;

    return (
        <div className="mobile-frame">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ fontWeight: 700 }}>SolarDesk Mobile</div>
                <div style={{ display: 'flex', gap: 8 }}>
                    <button className="toggle" onClick={() => setConnected(c => !c)}>
                        {connected ? 'Disconnect' : 'Connect'}
                    </button>
                </div>
            </div>
            <div className="mobile-cards">
                {[0, 1, 2].map(i => (
                    <div key={i} className="card" style={{ minWidth: 320 }}>
                        <div style={{ fontWeight: 700, marginBottom: 8 }}>
                            {i === 0 ? 'Portfolio' : i === 1 ? 'Swap' : 'Trending'}
                        </div>
                        <div style={{ height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ opacity: 0.65 }}>
                                {i === 0 ? (connected ? `$${balance.toLocaleString()}` : '$0.00') : i === 1 ? 'Quick Swap UI' : 'Trending coins'}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MobileNav;
