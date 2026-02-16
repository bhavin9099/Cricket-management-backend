import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MongooseModuleOptions, MongooseOptionsFactory } from "@nestjs/mongoose";



@Injectable()
export class MongooseConfigService implements MongooseOptionsFactory {

    constructor(private confige: ConfigService) { }

    createMongooseOptions(): Promise<MongooseModuleOptions> | MongooseModuleOptions {
        const username = this.confige.get("DATABASE_USER");
        const password = this.confige.get("DATABASE_PASSWORD");

        console.log("DB USER:", username);
        console.log("DB PASS:", password);
        const uri = `mongodb+srv://${username}:${password}@cluster0.jcionxx.mongodb.net/CB?retryWrites=true&w=majority`;


        return {
            uri,
        }

    }


}