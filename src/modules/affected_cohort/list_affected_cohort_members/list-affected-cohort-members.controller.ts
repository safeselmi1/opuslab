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
import { IListAffectedCohortMembersUseCase } from "./i-list-affected-cohort-members-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortMembersController {
  constructor(
    @Inject(UseCases.listAffectedCohortMembers)
    private readonly listUseCase: IListAffectedCohortMembersUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.students}`)
  async listAffectedCohortMembers(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const result = await this.listUseCase.execute({ cohortId, instructorId })

    if (result.isLeft()) {
      const { code, message, status } = result.error
      throw new HttpException({ code, message }, status)
    }

    return { cohortMembers: result.value }
  }
}
