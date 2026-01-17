import React, { createContext, useContext, useState, useEffect } from 'react';

const GamificationContext = createContext();

export const useGamification = () => useContext(GamificationContext);

export const GamificationProvider = ({ children }) => {
    const [xp, setXp] = useState(() => parseInt(localStorage.getItem('wavy_xp')) || 0);
    const [streak, setStreak] = useState(() => parseInt(localStorage.getItem('wavy_streak')) || 0);
    const [lastLogin, setLastLogin] = useState(() => localStorage.getItem('wavy_lastLogin') || null);
    const [level, setLevel] = useState(1);

    // Calculate Level based on XP: Simple sqrt curve
    useEffect(() => {
        const newLevel = Math.floor(Math.sqrt(xp / 100)) + 1;
        setLevel(newLevel);
        localStorage.setItem('wavy_xp', xp);
    }, [xp]);

    // Streak Logic
    useEffect(() => {
        const today = new Date().toDateString();
        if (lastLogin !== today) {
            if (lastLogin) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                if (yesterday.toDateString() === lastLogin) {
                    // Streak continues - do nothing here, wait for action? 
                    // Actually, let's just increment on load if valid?? 
                    // No, usually streak increments on action. But for now let's just check validity.
                } else {
                    // Broken streak
                    setStreak(0); // Optional: Soft reset?
                }
            }
            setLastLogin(today);
            localStorage.setItem('wavy_lastLogin', today);
        }
        localStorage.setItem('wavy_streak', streak);
    }, [lastLogin, streak]);


    const addXp = (amount) => {
        setXp(prev => prev + amount);
    };

    const incrementStreak = () => {
        // Logic to prevent multi-increment per day could go here
        setStreak(prev => prev + 1);
    };

    return (
        <GamificationContext.Provider value={{ xp, level, streak, addXp, incrementStreak }}>
            {children}
        </GamificationContext.Provider>
    );
};
