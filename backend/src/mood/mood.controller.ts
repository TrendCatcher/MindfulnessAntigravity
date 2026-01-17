import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { MoodService } from './mood.service';

@Controller('mood')
export class MoodController {
    constructor(private readonly moodService: MoodService) { }

    @Post(':userId')
    logMood(
        @Param('userId') userId: string,
        @Body('value') value: number,
        @Body('tags') tags: string[]
    ) {
        return this.moodService.logMood(userId, value, tags);
    }

    @Get(':userId')
    getHistory(@Param('userId') userId: string) {
        return this.moodService.getHistory(userId);
    }
}
