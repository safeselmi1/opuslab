import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { CohortMember } from "../../cohort_member/config/cohort-member.domain"
import { CohortMemberDTO } from "../../cohort_member/config/cohort-member.dto"
import { ICohortMemberRepo } from "../../cohort_member/config/i-cohort-member.repo"
import {
  GetCohortMemberArgs,
  GetCohortMemberResult,
  IGetAffectedCohortMemberUseCase,
} from "./i-get-affected-cohort-member-use-case"

@Injectable()
export class GetAffectedCohortMemberUseCase
  implements IGetAffectedCohortMemberUseCase
{
  constructor(
    @Inject(Repos.cohortInstructor)
    private readonly instructorRepo: ICohortInstructorRepo,
    @Inject(Mappers.cohortMember)
    private readonly cohortMemberMapper: IMapper<CohortMember, CohortMemberDTO>,
    @Inject(Repos.cohortMember) private readonly memberRepo: ICohortMemberRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetCohortMemberArgs): Promise<GetCohortMemberResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingInstructor = await this.instructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })
    if (!existingInstructor) {
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t(
          "common.errors.cohort_instructor_forbidden",
        ),
        status: HttpStatus.FORBIDDEN,
      })
    }

    const existingMember = await this.memberRepo.get({
      cohortId: args.cohortId,
      studentId: args.studentId,
    })
    if (!existingMember) {
      return Left.create({
        code: "cohort_member_not_found" as const,
        message: await this.translator.t(
          "common.errors.cohort_member_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    return Right.create(this.cohortMemberMapper.toDTO(existingMember))
  }
}
