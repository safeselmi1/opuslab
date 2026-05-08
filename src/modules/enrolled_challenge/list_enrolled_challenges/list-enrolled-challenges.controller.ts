import { Body, Controller, Get, Inject, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListEnrolledChallengesUseCase } from "./i-list-enrolled-challenges-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListEnrolledChallengesController {
  constructor(
    @Inject(UseCases.listEnrolledChallenges)
    private readonly listEnrolledChallengesUseCase: IListEnrolledChallengesUseCase,
  ) {}

  @Get(`${Routes.challenges}/${Routes.enrolled}`)
  async listEnrolledChallenges(
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const enrolledChallenges =
      await this.listEnrolledChallengesUseCase.execute(studentId)
    if (enrolledChallenges.isRight())
      return { enrolledChallenges: enrolledChallenges.value }
  }
}
