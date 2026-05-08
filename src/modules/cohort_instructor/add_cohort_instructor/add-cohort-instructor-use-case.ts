import { HttpStatus, Inject } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { ICohortInstructorRepo } from "../config/i-cohort-instructor.repo"
import { IInstructorJoinedCohortEvent } from "../instructor_joined_cohort/instructor-joined-cohort.event"
import {
  AddCohortInstructorArgs,
  AddCohortInstructorResult,
  IAddCohortInstructorUseCase,
} from "./i-add-cohort-instructor-use-case"

export class AddCohortInstructorUseCase implements IAddCohortInstructorUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Events.instructorJoinedCohort)
    private readonly instructorJoinedCohortEvent: IInstructorJoinedCohortEvent,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: AddCohortInstructorArgs,
  ): Promise<AddCohortInstructorResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort)
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t(
          "common.errors.this_cohort_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    if (existingCohort.status === "finished")
      return Left.create({
        code: "cohort_finished" as const,
        message: await this.translator.t("common.errors.cohort_finished"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingInstructor = await this.userRepo.getById(args.instructorId)
    if (!existingInstructor)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.instructor_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    if (existingInstructor.role !== "instructor")
      return Left.create({
        code: "not_an_instructor" as const,
        message: await this.translator.t("common.errors.not_an_instructor"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCohortInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (existingCohortInstructor) {
      return Left.create({
        code: "already_cohort_instructor" as const,
        message: await this.translator.t(
          "common.errors.already_cohort_instructor",
        ),
        status: HttpStatus.CONFLICT,
      })
    }

    await this.cohortInstructorRepo.save({
      affectedAt: new Date(),
      cohort: args.cohortId,
      expelledAt: undefined,
      instructor: args.instructorId,
    })

    await this.instructorJoinedCohortEvent.instructorJoinedCohort({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.cohort_instructor_assigned_successfully",
      ),
      payload: {
        cohortId: args.cohortId,
        instructorId: args.instructorId,
      },
    })
  }
}
