import { Injectable } from '@nestjs/common';

@Injectable()
export class MoodService {
    private moodLogs = [];

    logMood(userId: string, value: number, tags: string[]) {
        const log = { id: Date.now(), userId, value, tags, date: new Date() };
        this.moodLogs.push(log);
        return log;
    }

    getHistory(userId: string) {
        return this.moodLogs.filter(l => l.userId === userId);
    }
}
