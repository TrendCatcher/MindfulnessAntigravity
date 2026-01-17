// Simulating Backend Calls
const API_URL = 'http://localhost:3001';

export const api = {
    gamification: {
        getStats: async (userId) => {
            // Mock Response until Backend is fully ready to fetch from
            // const res = await fetch(`${API_URL}/gamification/${userId}`);
            // return res.json();
            return { xp: 150, level: 2, streak: 3 };
        },
        addXp: async (userId, amount) => {
            console.log(`API: Adding ${amount} XP to ${userId}`);
            return { success: true };
        }
    },
    mood: {
        log: async (userId, value, tags) => {
            console.log(`API: Logging mood ${value} with tags ${tags}`);
            return { success: true };
        }
    }
};
