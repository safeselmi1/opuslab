import {
  Controller,
  Delete,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IExpelCohortMemberUseCase } from "./i-expel-cohort-member-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ExpelCohortMemberController {
  constructor(
    @Inject(UseCases.expelCohortMember)
    private readonly expelUseCase: IExpelCohortMemberUseCase,
  ) {}

  @Delete(`:cohortId/${Routes.students}/:studentId`)
  async expelStudents(
    @Param("studentId", ValidateMongoId) studentId: string,
    @Param("cohortId", ValidateMongoId) cohortId: string,
  ) {
    const expelledCohortMember = await this.expelUseCase.execute({
      cohortId,
      studentId,
    })

    if (expelledCohortMember.isLeft()) {
      const { code, message, status } = expelledCohortMember.error
      throw new HttpException({ code, message }, status)
    }

    return expelledCohortMember.value
  }
}
