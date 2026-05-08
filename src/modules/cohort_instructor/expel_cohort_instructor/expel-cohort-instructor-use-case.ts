import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../config/i-cohort-instructor.repo"
import { IInstructorExpelledFromCohortEvent } from "../instructor_expelled_from_cohort/instructor-expelled-from-cohort.event"
import {
  ExpelCohortInstructorArgs,
  ExpelCohortInstructorResult,
  IExpelCohortInstructorUseCase,
} from "./i-expel-cohort-instructor-use-case"

@Injectable()
export class ExpelCohortInstructorUseCase
  implements IExpelCohortInstructorUseCase
{
  constructor(
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Events.instructorExpelledFromCohort)
    private readonly instructorExpelledFromCohort: IInstructorExpelledFromCohortEvent,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ExpelCohortInstructorArgs,
  ): Promise<ExpelCohortInstructorResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingCohortInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingCohortInstructor) {
      return Left.create({
        code: "cohort_instructor_not_found" as const,
        message: await this.translator.t(
          "common.errors.cohort_instructor_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    await this.cohortInstructorRepo.save({
      ...existingCohortInstructor,
      cohort: args.cohortId,
      expelledAt: new Date(),
      instructor: args.instructorId,
    })

    await this.instructorExpelledFromCohort.instructorExpelledFromCohort({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.instructor_expelled_successfully",
      ),
      payload: {
        cohortId: args.cohortId,
        instructorId: args.instructorId,
      },
    })
  }
}
