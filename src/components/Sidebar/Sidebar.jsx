import React from 'react';
import './Sidebar.css';
import logo from '../../assets/logo.png';

const Sidebar = () => {
    return (
        <aside className="sidebar card wire-hint">
            <div className="brand">
                <img src={logo} alt="SolarDesk Logo" style={{ width: 30, height: 30, borderRadius: 8 }} />
                SolarDesk
            </div>
            <nav className="nav">
                <button className="active">Dashboard</button>
                <button>Transactions</button>
                <button>Tokens</button>
            </nav>
        </aside>
    );
};

export default Sidebar;
