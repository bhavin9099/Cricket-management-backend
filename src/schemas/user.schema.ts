import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";


@Schema({
    timestamps : true
})

export class User {

    @Prop({required  :true})
    name : string

    @Prop({required : true, unique  :true})
    email : string

    @Prop({required  :true})
    password : string
}


const schema = SchemaFactory.createForClass(User);

export type UserDocument = User & Document;

export const User_MODEL = User.name;

export const UserSchema = schema;