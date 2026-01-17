import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { GamificationModule } from './gamification/gamification.module';
import { MoodModule } from './mood/mood.module';

@Module({
    imports: [
        ConfigModule.forRoot(),
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: 'localhost', // or 'postgres' if running in docker network
            port: 5432,
            username: 'wavy',
            password: 'wavy_password',
            database: 'wavy_db',
            entities: [__dirname + '/**/*.entity{.ts,.js}'],
            synchronize: true, // Auto-create tables (Dev only)
        }),
        GamificationModule,
        MoodModule,
    ],
})
export class AppModule { }
