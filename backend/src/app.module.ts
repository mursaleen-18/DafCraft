import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";

import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { AddDelegatesModule } from './add-delegates/add-delegates.module.js';

@Module({
  imports: [
    // Load environment variables globally
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Connect to MongoDB Atlas
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>("MONGO_URI"),
      }),
    }),

    AddDelegatesModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
