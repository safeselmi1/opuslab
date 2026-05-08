import {
  Body,
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetAffectedCohortMemberUseCase } from "./i-get-affected-cohort-member-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortMemberController {
  constructor(
    @Inject(UseCases.getAffectedCohortMember)
    private readonly getAffectedCohortMemberUseCase: IGetAffectedCohortMemberUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.students}/:studentId`)
  async getAffectedCohortMember(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
  ) {
    const cohortMember = await this.getAffectedCohortMemberUseCase.execute({
      cohortId,
      instructorId,
      studentId,
    })

    if (cohortMember.isLeft()) {
      const { code, message, status } = cohortMember.error
      throw new HttpException({ code, message }, status)
    }

    return { cohortMember: cohortMember.value }
  }
}
