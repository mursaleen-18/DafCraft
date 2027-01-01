import { Body, Controller, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";

import { AddDelegatesService } from "./add-delegates.service.js";
import { CreateDelegateDto } from "./dto/create-delegate.dto.js";

@ApiTags("Add Delegates")
@Controller("add-delegates")
export class AddDelegatesController {
    constructor(private readonly addDelegatesService: AddDelegatesService) {}

    @Post()
    @ApiOperation({ summary: "Register a new delegate" })
    create(@Body() createDelegateDto: CreateDelegateDto) {
        return this.addDelegatesService.create(createDelegateDto);
    }
}
