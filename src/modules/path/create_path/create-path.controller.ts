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
import { CreatePathArgs } from "./create-path-args"
import { ICreatePathUseCase } from "./i-create-path-use-case"

@Controller(Routes.paths)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class CreatePathController {
  constructor(
    @Inject(UseCases.createPath)
    private readonly createPathUseCase: ICreatePathUseCase,
  ) {}

  @Post()
  async createPath(@Body() args: CreatePathArgs, @Res() res: Response) {
    const createdPath = await this.createPathUseCase.execute(args)
    if (createdPath.isRight())
      return res.status(HttpStatus.CREATED).json(createdPath.value)
  }
}
