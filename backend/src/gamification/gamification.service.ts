import { Injectable } from '@nestjs/common';

@Injectable()
export class GamificationService {
    // Mock In-Memory DB for MVP (Replace with TypeORM Repositories later)
    private userStats = {
        userId: 'user-1',
        xp: 120,
        level: 2,
        streak: 3,
        lastLogin: new Date().toDateString(),
    };

    getStats(userId: string) {
        // In real app, query DB
        return this.userStats;
    }

    addXp(userId: string, amount: number) {
        this.userStats.xp += amount;
        // Level Up Logic: Level = sqrt(XP / 100)
        this.userStats.level = Math.floor(Math.sqrt(this.userStats.xp / 100)) + 1;
        return this.userStats;
    }

    incrementStreak(userId: string) {
        // Basic mock logic
        this.userStats.streak += 1;
        return this.userStats;
    }
}
