import {
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IAddCohortMemberUseCase } from "./i-add-cohort-member-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class AddCohortMemberController {
  constructor(
    @Inject(UseCases.addCohortMember)
    private readonly addCohortMemberUseCase: IAddCohortMemberUseCase,
  ) {}

  @Post(`:cohortId/${Routes.students}/:studentId`)
  async addCohortMember(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
    @Res() res: Response,
  ) {
    const createdCohortMember = await this.addCohortMemberUseCase.execute({
      cohortId,
      studentId,
    })

    if (createdCohortMember.isLeft()) {
      const { code, message, status } = createdCohortMember.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(createdCohortMember.value)
  }
}
