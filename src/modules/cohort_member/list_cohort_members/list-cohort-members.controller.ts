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
import { IListCohortMembersUseCase } from "./i-list-cohort-members-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ListCohortMembersController {
  constructor(
    @Inject(UseCases.listCohortMembers)
    private readonly listCohortMembersUseCase: IListCohortMembersUseCase,
  ) {}

  @Get(`:cohortId/${Routes.students}`)
  async listStudents(@Param("cohortId", ValidateMongoId) cohortId: string) {
    const result = await this.listCohortMembersUseCase.execute(cohortId)

    if (result.isLeft()) {
      const { code, message, status } = result.error
      throw new HttpException({ code, message }, status)
    }
    return { cohortMembers: result.value }
  }
}
