import React from 'react';
import './Header.css';

const Header = ({ light, setLight, connected, setConnected }) => {
    return (
        <div className="topbar">
            <div className="title">SolarDesk</div>
            <div className="controls">
                <button className="toggle" onClick={() => setLight(!light)}>
                    {light ? 'Dark Mode' : 'Light Mode'}
                </button>
                <button className="toggle" onClick={() => setConnected(c => !c)}>
                    {connected ? 'Disconnect' : 'Connect Wallet'}
                </button>
            </div>
        </div>
    );
};

export default Header;
