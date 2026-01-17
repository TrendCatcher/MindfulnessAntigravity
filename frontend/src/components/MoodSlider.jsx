import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MoodSlider = ({ onValueChange }) => {
    const [value, setValue] = useState(50);

    const handleChange = (e) => {
        setValue(e.target.value);
        if (onValueChange) onValueChange(e.target.value);
    };

    const getEmoji = (val) => {
        if (val < 20) return '🤯'; // Stressed
        if (val < 40) return '😰'; // Anxious
        if (val < 60) return '😐'; // Neutral
        if (val < 80) return '🙂'; // Good
        return '🥰'; // Great
    };

    return (
        <div style={{ padding: '1rem', background: '#2d2d2d', borderRadius: '16px', margin: '1rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ color: '#ccc' }}>How are you feeling?</span>
                <motion.span
                    key={getEmoji(value)}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    style={{ fontSize: '2rem' }}
                >
                    {getEmoji(value)}
                </motion.span>
            </div>
            <input
                type="range"
                min="0"
                max="100"
                value={value}
                onChange={handleChange}
                style={{
                    width: '100%',
                    accentColor: '#ffa500', // Warm orange
                    cursor: 'pointer'
                }}
            />
        </div>
    );
};

export default MoodSlider;
