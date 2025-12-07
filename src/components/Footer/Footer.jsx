import React from 'react';
import './Footer.css';
import logo from '../../assets/logo.png';
import telegram from '../../assets/telegram.png';
import twitter from '../../assets/twitter.png';
import github from '../../assets/github.png';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-brand">
                <img src={logo} alt="SolarDesk" style={{ width: 24, height: 24, borderRadius: 6 }} />
                SolarDesk © 2025
            </div>
            <div className="footer-links">
                <a href="https://t.me" target="_blank" rel="noopener noreferrer">
                    <img src={telegram} alt="Telegram" className="footer-icon" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <img src={twitter} alt="X (Twitter)" className="footer-icon" />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    <img src={github} alt="GitHub" className="footer-icon" />
                </a>
            </div>
        </footer>
    );
};

export default Footer;
