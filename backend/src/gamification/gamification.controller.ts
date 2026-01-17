import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { GamificationService } from './gamification.service';

@Controller('gamification')
export class GamificationController {
    constructor(private readonly gameService: GamificationService) { }

    @Get(':userId')
    getStats(@Param('userId') userId: string) {
        return this.gameService.getStats(userId);
    }

    @Post(':userId/xp')
    addXp(@Param('userId') userId: string, @Body('amount') amount: number) {
        return this.gameService.addXp(userId, amount);
    }
}
