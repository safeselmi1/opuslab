import { HttpStatus, Inject } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { ICohortMemberRepo } from "../config/i-cohort-member.repo"
import { IStudentJoinedCohortEvent } from "../student_joined_cohort/student-joined-cohort.event"
import {
  AddCohortMemberArgs,
  AddCohortMemberResult,
  IAddCohortMemberUseCase,
} from "./i-add-cohort-member-use-case"

export class AddCohortMemberUseCase implements IAddCohortMemberUseCase {
  constructor(
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.cohort)
    private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.user)
    private readonly userRepo: IUserRepo,
    @Inject(Events.studentJoinedCohort)
    private readonly studentJoinedCohortEvent: IStudentJoinedCohortEvent,
    private readonly translator: Translator,
  ) {}

  async execute(args: AddCohortMemberArgs): Promise<AddCohortMemberResult> {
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
        message: await this.translator.t("common.errors.cohort_is_finished"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingStudent = await this.userRepo.getById(args.studentId)
    if (!existingStudent)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.student_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    if (existingStudent.role !== "student")
      return Left.create({
        code: "not_student" as const,
        message: await this.translator.t("common.errors.not_student"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCohortMember = await this.cohortMemberRepo.get({
      cohortId: args.cohortId,
      studentId: args.studentId,
    })

    if (existingCohortMember)
      return Left.create({
        code: "already_cohort_member" as const,
        message: await this.translator.t("common.errors.already_cohort_member"),
        status: HttpStatus.CONFLICT,
      })

    const studentOngoingCohorts = await this.cohortRepo.list({
      pathId: existingCohort.path,
      status: "ongoing",
      studentId: args.studentId,
    })

    if (studentOngoingCohorts.length > 0)
      return Left.create({
        code: "cohort_path_associated_with_active_cohort" as const,
        message: await this.translator.t(
          "common.errors.cohort_path_associated_with_active_cohort",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    await this.cohortMemberRepo.save({
      cohort: args.cohortId,
      expelledAt: undefined,
      joinedAt: new Date(),
      student: args.studentId,
    })

    await this.studentJoinedCohortEvent.studentJoinedCohort({
      cohortId: args.cohortId,
      studentId: args.studentId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.cohort_member_added_successfully",
      ),
      payload: {
        cohortId: args.cohortId,
        studentId: args.studentId,
      },
    })
  }
}
