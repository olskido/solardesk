import React from 'react';
import './RightPanel.css';

const RightPanel = ({ setShowDex }) => {
    return (
        <aside>
            <div className="card">
                <div style={{ fontWeight: 700, marginBottom: 10 }}>Holdings</div>
                <div className="holdings">
                    <div className="holding-row"><div>SOL</div><div>$842,000</div></div>
                    <div className="holding-row"><div>JitoSOL</div><div>$200,000</div></div>
                    <div className="holding-row"><div>USDC</div><div>$120,000</div></div>
                </div>
            </div>

            <div className="card" style={{ marginTop: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: 700 }}>DexScreener</div>
                    <div style={{ opacity: 0.7 }}>LIVE</div>
                </div>
                <div style={{ marginTop: 12 }} className="candles">
                    <svg viewBox="0 0 200 80" style={{ width: '100%' }}>
                        {[...Array(10)].map((_, i) => {
                            const x = 10 + i * 18;
                            const h = 20 + (i % 3) * 12;
                            const y = 60 - h;
                            return <rect key={i} x={x} y={y} width={8} height={h} rx={2} fill={i % 2 ? '#ef4444' : '#34d399'} />;
                        })}
                    </svg>
                </div>
                <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
                    <div>Liquidity</div><div>$185,192</div>
                </div>
                <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
                    <div>Volume</div><div>$55,340</div>
                </div>
                <button
                    style={{ marginTop: 12, width: '100%', padding: 12, borderRadius: 10, border: 0, background: 'linear-gradient(90deg,var(--purple),var(--accent))', color: '#fff', cursor: 'pointer' }}
                    onClick={() => setShowDex(true)}
                >
                    Swap Now
                </button>
            </div>
        </aside>
    );
};

export default RightPanel;
