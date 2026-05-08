import {
  Body,
  Controller,
  HttpStatus,
  Inject,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { CreateCheckpointArgs } from "./create-checkpoint-args"
import { ICreateCheckpointUseCase } from "./i-create-checkpoint-use-case"

@Controller(Routes.checkpoints)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class CreateCheckpointController {
  constructor(
    @Inject(UseCases.createCheckpoint)
    private readonly createCheckpointUseCase: ICreateCheckpointUseCase,
  ) {}

  @Post()
  async createCheckpoint(
    @Body() args: CreateCheckpointArgs,
    @Res() res: Response,
  ) {
    const createdCheckpoint = await this.createCheckpointUseCase.execute(args)

    if (createdCheckpoint.isRight())
      return res.status(HttpStatus.CREATED).json(createdCheckpoint.value)
  }
}
