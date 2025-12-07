import React from 'react';
import './ConnectScreen.css';

const ConnectScreen = ({ setConnected }) => {
    return (
        <div className="connect-screen glass-wide">
            <div className="connect-panel">
                <button className="connect-btn" onClick={() => setConnected(true)}>
                    Connect Wallet
                </button>
                <div className="muted">$0.00 – Zero bags. Perfect time to ape.</div>
                <div className="cta-row">
                    <button>Bridge to Solana</button>
                    <button>Copy Address</button>
                    <button>Quick Swap</button>
                </div>
            </div>
        </div>
    );
};

export default ConnectScreen;
