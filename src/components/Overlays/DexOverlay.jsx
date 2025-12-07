import React from 'react';
import './DexOverlay.css';

const DexOverlay = ({ showDex, setShowDex }) => {
    return (
        <div className={`dex-overlay ${showDex ? '' : 'dex-hidden'}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: 700 }}>DexScreener — JitoSOL</div>
                <button onClick={() => setShowDex(false)} className="toggle">Close</button>
            </div>
            <div style={{ marginTop: 12 }} className="candles">
                <svg viewBox="0 0 400 180" style={{ width: '100%', height: 260 }}>
                    {[...Array(24)].map((_, i) => {
                        const x = 8 + i * 16;
                        const h = 6 + ((i * 7) % 40);
                        const up = i % 2 === 0;
                        return <rect key={i} x={x} y={170 - h} width={10} height={h} rx={2} fill={up ? '#34d399' : '#ef4444'} />;
                    })}
                </svg>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
                <div>
                    <div style={{ fontSize: 12, opacity: 0.8 }}>Liquidity</div>
                    <div style={{ fontWeight: 700 }}>$185,192</div>
                </div>
                <div>
                    <div style={{ fontSize: 12, opacity: 0.8 }}>Volume</div>
                    <div style={{ fontWeight: 700 }}>$55,340</div>
                </div>
                <div>
                    <div style={{ fontSize: 12, opacity: 0.8 }}>Buy / Sell</div>
                    <div style={{ fontWeight: 700 }}>62% / 38%</div>
                </div>
            </div>
            <div style={{ marginTop: 14 }}>
                <button style={{ width: '100%', padding: 12, borderRadius: 12, border: 0, background: 'linear-gradient(90deg,var(--purple),var(--accent))', color: '#fff', cursor: 'pointer' }}>Swap Now</button>
            </div>
        </div>
    );
};

export default DexOverlay;
