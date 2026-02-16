import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports : [PassportModule,UserModule, JwtModule.register({
    secret : "mysecret",
    signOptions : {expiresIn : "1d"}
  })],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  
})
export class AuthModule {}
