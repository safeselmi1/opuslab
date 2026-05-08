// expel-student-from-cohort-use-case.ts
import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortMemberRepo } from "../config/i-cohort-member.repo"
import { IStudentExpelledFromCohortEvent } from "../student_expelled_from_cohort/student-expelled-from-cohort.event"
import {
  ExpelCohortMemberArgs,
  ExpelCohortMemberResult,
  IExpelCohortMemberUseCase,
} from "./i-expel-cohort-member-use-case"

@Injectable()
export class ExpelCohortMemberUseCase implements IExpelCohortMemberUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Events.studentExpelledFromCohort)
    private readonly studentExpelledFromCohortEvent: IStudentExpelledFromCohortEvent,
    private readonly translator: Translator,
  ) {}

  async execute(args: ExpelCohortMemberArgs): Promise<ExpelCohortMemberResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingCohortMember = await this.cohortMemberRepo.get({
      cohortId: args.cohortId,
      studentId: args.studentId,
    })

    if (!existingCohortMember) {
      return Left.create({
        code: "cohort_member_not_found" as const,
        message: await this.translator.t("common.errors.student_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    await this.cohortMemberRepo.save({
      ...existingCohortMember,
      cohort: args.cohortId,
      expelledAt: new Date(),
      student: args.studentId,
    })

    await this.studentExpelledFromCohortEvent.studentExpelledFromCohort({
      cohortId: args.cohortId,
      studentId: args.studentId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.student_expelled_successfully",
      ),
      payload: {
        cohortId: args.cohortId,
        studentId: args.studentId,
      },
    })
  }
}
