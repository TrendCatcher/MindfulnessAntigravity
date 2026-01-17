import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GamificationBar from '../components/GamificationBar'
import EnergyGraph from '../components/EnergyGraph'
import MoodSlider from '../components/MoodSlider'
import MissionModal from '../components/MissionModal'
import { useGamification } from '../context/GamificationContext'
import { api } from '../services/api' // New API Layer

const Dashboard = () => {
    const { incrementStreak } = useGamification();
    const [activeMission, setActiveMission] = useState(null);
    const [selectedTags, setSelectedTags] = useState([]);

    useEffect(() => {
        // Sync with Backend
        api.gamification.getStats('user-1').then(stats => {
            console.log("Synced Stats:", stats);
            // In real app, update Context with these stats
        });
        incrementStreak();
    }, []);

    const toggleTag = (tag) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(prev => prev.filter(t => t !== tag));
        } else {
            setSelectedTags(prev => [...prev, tag]);
        }
    };

    const handleMissionComplete = (xp) => {
        api.gamification.addXp('user-1', xp);
        setActiveMission(null);
    }

    const missions = [
        { id: 'm1', title: 'Deep Breaths', type: 'meditation', duration: 10, xp: 50 },
        { id: 'm2', title: 'Gratitude Journal', type: 'journal', xp: 100 },
    ];

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem' }}>
            <GamificationBar />
            <EnergyGraph />

            <section style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Today's Mood</h3>
                <MoodSlider onValueChange={(val) => api.mood.log('user-1', val, selectedTags)} />
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                    {['Anxious', 'Tired', 'Excited', 'Calm', 'Focus'].map(tag => (
                        <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                background: selectedTags.includes(tag) ? '#ff9a9e' : '#333',
                                color: selectedTags.includes(tag) ? '#000' : '#ccc',
                                fontSize: '0.9rem',
                                transition: 'all 0.3s'
                            }}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </section>

            <section>
                <h3 style={{ marginBottom: '1rem' }}>Recommended Missions</h3>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {missions.map(mission => (
                        <motion.div
                            key={mission.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setActiveMission(mission)}
                            style={{
                                padding: '1.2rem',
                                background: '#1e1e1e',
                                borderRadius: '16px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                cursor: 'pointer',
                                border: '1px solid #333'
                            }}
                        >
                            <div>
                                <div style={{ fontWeight: 'bold' }}>{mission.title}</div>
                                <div style={{ fontSize: '0.8rem', color: '#888' }}>{mission.type === 'meditation' ? '3 min' : 'Write'} • {mission.xp} XP</div>
                            </div>
                            <div style={{
                                width: '30px', height: '30px', borderRadius: '50%',
                                background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666'
                            }}>
                                ▶
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <AnimatePresence>
                {activeMission && (
                    <MissionModal
                        mission={activeMission}
                        onClose={() => handleMissionComplete(activeMission.xp)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
