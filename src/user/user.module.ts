import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User_MODEL, UserSchema } from 'src/schemas/user.schema';

@Module({
  imports : [
    MongooseModule.forFeature([
      {name : User_MODEL, schema : UserSchema}
    ])
  ],
  providers: [UserService],
  controllers: [UserController],
  exports : [UserService,MongooseModule]
})
export class UserModule {}
