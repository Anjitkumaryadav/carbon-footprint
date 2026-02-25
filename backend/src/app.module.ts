import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ActivitiesModule } from './activities/activities.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { DatabaseModule } from './database/database.module';
import { SuggestionsModule } from './suggestions/suggestions.module';
import { LeaderboardModule } from './leaderboard/leaderboard.module';
import { Web3Module } from './web3/web3.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ActivitiesModule,
    AnalyticsModule,
    DatabaseModule,
    SuggestionsModule,
    LeaderboardModule,
    Web3Module,
    AuthModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
