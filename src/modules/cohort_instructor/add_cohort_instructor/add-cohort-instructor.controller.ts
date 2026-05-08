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
import { IAddCohortInstructorUseCase } from "./i-add-cohort-instructor-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class AddCohortInstructorController {
  constructor(
    @Inject(UseCases.addCohortInstructor)
    private readonly addCohortInstructorUseCase: IAddCohortInstructorUseCase,
  ) {}

  @Post(`:cohortId/${Routes.instructors}/:userId`)
  async addCohortInstructor(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("userId", ValidateMongoId) instructorId: string,
    @Res() res: Response,
  ) {
    const addCohortInstructor = await this.addCohortInstructorUseCase.execute({
      cohortId,
      instructorId,
    })

    if (addCohortInstructor.isLeft()) {
      const { code, message, status } = addCohortInstructor.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(addCohortInstructor.value)
  }
}
