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
  IListAffectedCohortMembersUseCase,
  ListAffectedCohortMembers,
  ListAffectedCohortMembersArgs,
} from "./i-list-affected-cohort-members-use-case"

@Injectable()
export class ListAffectedCohortMembersUseCase
  implements IListAffectedCohortMembersUseCase
{
  constructor(
    @Inject(Mappers.cohortMember)
    private readonly cohortMemberMapper: IMapper<CohortMember, CohortMemberDTO>,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListAffectedCohortMembersArgs,
  ): Promise<ListAffectedCohortMembers> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingInstructor) {
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t("common.errors.not_cohort_instructor"),
        status: HttpStatus.FORBIDDEN,
      })
    }

    const members = await this.cohortMemberRepo.listByCohortId(args.cohortId)
    const mappedMembers = members.map(this.cohortMemberMapper.toDTO)
    return Right.create(mappedMembers)
  }
}
