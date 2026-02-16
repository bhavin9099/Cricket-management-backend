import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from "bcrypt";
import { Model } from 'mongoose';
import { User_MODEL, UserDocument } from 'src/schemas/user.schema';


@Injectable()
export class AuthService {


    constructor(@InjectModel(User_MODEL) private readonly usermodel : Model<UserDocument>, private readonly jwtService : JwtService){}
    

    async register(dto){

        const hasedPassword = await bcrypt.hash(dto.password, 10);

        const user = await this.usermodel.create({
            name : dto.name,
            email : dto.email,
            password : hasedPassword
        })

        return user;
    }


    async login(dto){
        const user = await this.usermodel.findOne({email : dto.email});

        if(!user){
            throw new BadRequestException("Invalid email")
        }

        const isMatch = await bcrypt.compare(dto.password, user.password);

        if(!isMatch){
            throw new BadRequestException("Invalid password");
        }

        const payload = {
            userId : user._id,
            email : user.email,
        };

        return { 
            access_token  : this.jwtService.sign(payload)
        }
    }
}
