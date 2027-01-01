import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { AddDelegatesController } from "./add-delegates.controller.js";
import { AddDelegatesService } from "./add-delegates.service.js";

import {
  Delegate,
  DelegateSchema,
  RegistrationCounter,
  RegistrationCounterSchema,
} from "./schemas/delegate.schema.js";

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Delegate.name,
        schema: DelegateSchema,
      },
      {
        name: RegistrationCounter.name,
        schema: RegistrationCounterSchema,
      },
    ]),
  ],
  controllers: [AddDelegatesController],
  providers: [AddDelegatesService],
})
export class AddDelegatesModule {}
