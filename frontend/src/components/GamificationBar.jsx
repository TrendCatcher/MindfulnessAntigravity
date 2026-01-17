import React from 'react';
import { useGamification } from '../context/GamificationContext';

const GamificationBar = () => {
    const { level, xp, streak } = useGamification();
    const nextLevelXp = Math.pow(level, 2) * 100; // Inverse of level calc
    const prevLevelXp = Math.pow(level - 1, 2) * 100;
    const progress = Math.min(100, Math.max(0, ((xp - prevLevelXp) / (nextLevelXp - prevLevelXp)) * 100));

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 0',
            marginBottom: '1rem'
        }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, marginRight: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#aaa' }}>
                    <span>Lv.{level}</span>
                    <span>{Math.floor(xp)} XP</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#333', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #ff9a9e, #fecfef)', transition: 'width 0.5s ease' }} />
                </div>
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                background: 'rgba(255, 165, 0, 0.1)',
                padding: '0.4rem 0.8rem',
                borderRadius: '12px',
                color: '#ffa500'
            }}>
                <span>🔥</span>
                <span style={{ fontWeight: 'bold' }}>{streak}</span>
            </div>
        </div>
    );
};

export default GamificationBar;
