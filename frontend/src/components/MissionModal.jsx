import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGamification } from '../context/GamificationContext';

const MissionModal = ({ mission, onClose }) => {
    const { addXp } = useGamification();
    const [status, setStatus] = useState('active'); // active, completed
    const [timeLeft, setTimeLeft] = useState(mission.duration || 60);

    useEffect(() => {
        if (mission.type === 'meditation' && status === 'active') {
            const timer = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        setStatus('completed');
                        addXp(mission.xp);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [mission, status, addXp]);

    const handleJournalSubmit = () => {
        setStatus('completed');
        addXp(mission.xp);
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ background: '#1e1e1e', padding: '2rem', borderRadius: '24px', width: '90%', maxWidth: '400px', textAlign: 'center' }}
            >
                <h2 style={{ marginBottom: '1rem' }}>{mission.title}</h2>

                {status === 'active' && mission.type === 'meditation' && (
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', margin: '2rem 0', fontFamily: 'monospace' }}>
                        00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                    </div>
                )}

                {status === 'active' && mission.type === 'journal' && (
                    <textarea
                        placeholder="Write down 3 things you are grateful for..."
                        style={{ width: '100%', height: '100px', padding: '1rem', borderRadius: '12px', background: '#333', color: 'white', border: 'none', marginBottom: '1rem' }}
                    />
                )}

                {status === 'completed' ? (
                    <div>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎉</div>
                        <h3>Mission Complete!</h3>
                        <p style={{ color: '#ff9a9e' }}>+{mission.xp} XP</p>
                        <button onClick={onClose} style={{ marginTop: '2rem', padding: '1rem 2rem', background: '#2f81f7', color: 'white', borderRadius: '12px', fontWeight: 'bold' }}>
                            Close
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        {mission.type === 'journal' && (
                            <button onClick={handleJournalSubmit} style={{ padding: '0.8rem 1.5rem', background: '#2f81f7', color: 'white', borderRadius: '12px' }}>
                                Done
                            </button>
                        )}
                        <button onClick={onClose} style={{ padding: '0.8rem 1.5rem', background: '#333', color: '#ccc', borderRadius: '12px' }}>
                            Cancel
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default MissionModal;
