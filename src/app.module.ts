import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { playerModel } from './player/player.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { MongooseConfigService } from './mongoose-confige.service';
import { teamModel } from './Team/team.module';
import { MatchModule } from './match/match.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { StatsModule } from './stats/stats.module';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal : true}),
    MongooseModule.forRootAsync({
      imports : [ConfigModule],
      useClass : MongooseConfigService,
    }),
    playerModel,
    teamModel,
    MatchModule,
    UserModule,
    AuthModule,
    StatsModule
  
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
