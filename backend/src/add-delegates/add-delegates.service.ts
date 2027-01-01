import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import {
    Delegate,
    DelegateDocument,
    ParticipantType,
    RegistrationCounter,
} from "./schemas/delegate.schema.js";

import { CreateDelegateDto } from "./dto/create-delegate.dto.js";

@Injectable()
export class AddDelegatesService {
    constructor(
        @InjectModel(Delegate.name)
        private readonly delegateModel: Model<DelegateDocument>,

        @InjectModel(RegistrationCounter.name)
        private readonly counterModel: Model<RegistrationCounter>,
    ) {}

    private getPrefix(type: ParticipantType): string {
        const prefixes = {
            [ParticipantType.DELEGATE]: "DG",
            [ParticipantType.SPECIAL_GUEST]: "SG",
            [ParticipantType.ATTENDEE]: "AT",
            [ParticipantType.SPOT]: "SP",
        };

        return prefixes[type];
    }

    private async generateRegistrationId(
        participantType: ParticipantType,
    ): Promise<string> {
        const prefix = this.getPrefix(participantType);

        const counter = await this.counterModel.findOneAndUpdate(
            { participantType: prefix },
            { $inc: { sequence: 1 } },
            {
                returnDocument: "after",
                upsert: true,
                setDefaultsOnInsert: true,
            },
        );

        return `${prefix}${String(counter.sequence).padStart(5, "0")}`;
    }

    async create(createDelegateDto: CreateDelegateDto) {
        const registrationId = await this.generateRegistrationId(
            createDelegateDto.participantType,
        );

        const delegate = new this.delegateModel({
            ...createDelegateDto,
            registrationId,
        });

        return delegate.save();
    }
}
