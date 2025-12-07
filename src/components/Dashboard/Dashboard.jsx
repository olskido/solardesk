import React from 'react';
import './Dashboard.css';
import RightPanel from '../RightPanel/RightPanel';

const Dashboard = ({ balance, setShowDex }) => {
    return (
        <div className="grid">
            <div>
                <div className="card big card-top">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
                        <div>
                            <div className="big-balance">${balance.toLocaleString()}</div>
                            <div style={{ marginTop: 6 }}><span className="gain">+24.3%</span></div>
                        </div>
                        <div style={{ width: 420, maxWidth: '100%' }}>
                            <div className="ai-card">
                                <div className="ai-left">
                                    You have <strong>42 idle SOL</strong> → swap to <strong>JitoSOL</strong> for <strong>11.8% APY</strong>
                                </div>
                                <button className="execute">Execute Swap</button>
                            </div>
                            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                                <button className="toggle">Bridge to Solana</button>
                                <button className="toggle">Copy Address</button>
                                <button className="toggle">Quick Swap</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 18, marginTop: 18, flexWrap: 'wrap' }}>
                    <div className="card" style={{ width: 220, textAlign: 'center', flexGrow: 1 }}>
                        <svg className="donut" viewBox="0 0 42 42" xmlns="http://www.w3.org/2000/svg">
                            <circle r="15.9155" cx="21" cy="21" fill="transparent" stroke="#111" strokeWidth="8" />
                            <circle r="15.9155" cx="21" cy="21" fill="transparent" stroke="#60a5fa" strokeWidth="8" strokeDasharray="40 60" strokeLinecap="round" transform="rotate(-90 21 21)" />
                            <circle r="15.9155" cx="21" cy="21" fill="transparent" stroke="#a78bfa" strokeWidth="8" strokeDasharray="27 73" strokeLinecap="round" transform="rotate(-30 21 21)" />
                        </svg>
                        <div style={{ marginTop: 8 }}>Allocation</div>
                        <div style={{ marginTop: 10, fontSize: 13, textAlign: 'left', paddingLeft: 20 }}>
                            <div>40% Staking</div>
                            <div>27% USDC</div>
                            <div>10% JitoSOL</div>
                        </div>
                    </div>

                    <div className="card" style={{ flex: 1, minWidth: 300 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontWeight: 700 }}>30-Day PnL</div>
                            <div style={{ opacity: 0.8 }}>View</div>
                        </div>
                        <div className="pnl">
                            <svg viewBox="0 0 200 60" preserveAspectRatio="none" style={{ width: '100%', height: 120 }}>
                                <polyline fill="none" stroke="#a78bfa" strokeWidth="3" points="0,40 20,36 40,28 60,34 80,22 100,30 120,18 140,26 160,14 180,20 200,10" />
                            </svg>
                        </div>

                        <div style={{ marginTop: 12 }}>
                            <div style={{ fontWeight: 700, marginBottom: 8 }}>Trending on Solana</div>
                            <div className="trending">
                                {[
                                    { t: 'JitoSOL', p: '+11.8%' },
                                    { t: 'SOL', p: '+8.7%' },
                                    { t: 'ORCA', p: '+4.5%' },
                                    { t: 'STEP', p: '+3.9%' },
                                    { t: 'MANA', p: '+2.2%' }
                                ].map((c, idx) => (
                                    <div key={idx} className="coin" onClick={() => setShowDex(true)}>
                                        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                            <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(90deg,#f0abfc,#60a5fa)' }}></div>
                                            <div>{c.t}</div>
                                        </div>
                                        <div style={{ color: '#34d399' }}>{c.p}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <RightPanel setShowDex={setShowDex} />
        </div>
    );
};

export default Dashboard;
