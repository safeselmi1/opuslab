import {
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
import { IGetCohortMemberUseCase } from "./i-get-cohort-member-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class GetCohortMemberController {
  constructor(
    @Inject(UseCases.getCohortMember)
    private readonly getCohortMemberUseCase: IGetCohortMemberUseCase,
  ) {}

  @Get(`:cohortId/${Routes.students}/:studentId`)
  async getMember(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
  ) {
    const cohortMember = await this.getCohortMemberUseCase.execute({
      cohortId,
      studentId,
    })

    if (cohortMember.isLeft()) {
      const { code, message, status } = cohortMember.error
      throw new HttpException({ code, message }, status)
    }

    return { cohortMember: cohortMember.value }
  }
}
