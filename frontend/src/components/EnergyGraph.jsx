import React from 'react';
import { motion } from 'framer-motion';

const EnergyGraph = () => {
    return (
        <div style={{ padding: '1.5rem', background: '#1e1e1e', borderRadius: '20px', marginBottom: '1.5rem', border: '1px solid #333' }}>
            <h3 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.1rem' }}>Brain Energy Score</h3>
            <div style={{ position: 'relative', height: '150px', display: 'flex', alignItems: 'flex-end' }}>
                <svg viewBox="0 0 300 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                    <defs>
                        <linearGradient id="warmGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ff9a9e" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="#fad0c4" stopOpacity="0.2" />
                        </linearGradient>
                    </defs>
                    <motion.path
                        d="M0,50 C50,80 100,20 150,50 C200,80 250,20 300,60 L300,100 L0,100 Z"
                        fill="url(#warmGradient)"
                        initial={{ d: "M0,100 L300,100 L0,100 Z" }}
                        animate={{ d: "M0,50 C50,80 100,20 150,50 C200,80 250,20 300,60 L300,100 L0,100 Z" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                    <motion.path
                        d="M0,50 C50,80 100,20 150,50 C200,80 250,20 300,60"
                        fill="none"
                        stroke="#ff9a9e"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </svg>
                <div style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '2rem', fontWeight: 'bold', color: '#ff9a9e' }}>
                    84
                    <span style={{ fontSize: '0.8rem', color: '#888', display: 'block' }}>Excellent</span>
                </div>
            </div>
        </div>
    );
};

export default EnergyGraph;
