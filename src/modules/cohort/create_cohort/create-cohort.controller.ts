import {
  Body,
  Controller,
  HttpException,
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
import { CreateCohortArgs } from "./create-cohort-args"
import { ICreateCohortUseCase } from "./i-create-cohort-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class CreateCohortController {
  constructor(
    @Inject(UseCases.createCohort)
    private readonly createCohortUseCase: ICreateCohortUseCase,
  ) {}

  @Post()
  async createCohort(@Body() args: CreateCohortArgs, @Res() res: Response) {
    const createdCohort = await this.createCohortUseCase.execute(args)
    if (createdCohort.isLeft()) {
      const { code, message, status } = createdCohort.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(createdCohort.value)
  }
}
