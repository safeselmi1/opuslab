import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListStudentEnrolledPathsUseCase } from "./i-list-student-enrolled-paths-use-case"

@Controller(Routes.students)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ListStudentEnrolledPathsController {
  constructor(
    @Inject(UseCases.listStudentEnrolledPaths)
    private readonly listStudentEnrolledPathsUseCase: IListStudentEnrolledPathsUseCase,
  ) {}

  @Get(`:studentId/${Routes.enrolled}`)
  async listStudentEnrolledPaths(
    @Param("studentId", ValidateMongoId) studentId: string,
  ) {
    const enrolledPaths =
      await this.listStudentEnrolledPathsUseCase.execute(studentId)

    if (enrolledPaths.isLeft()) {
      const { code, message, status } = enrolledPaths.error
      throw new HttpException({ code, message }, status)
    }

    return { enrolledPaths: enrolledPaths.value }
  }
}
