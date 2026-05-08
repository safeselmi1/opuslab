import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { CohortMember } from "../config/cohort-member.domain"
import { CohortMemberDTO } from "../config/cohort-member.dto"
import { ICohortMemberRepo } from "../config/i-cohort-member.repo"
import {
  GetCohortMemberArgs,
  GetCohortMemberResult,
  IGetCohortMemberUseCase,
} from "./i-get-cohort-member-use-case"

@Injectable()
export class GetCohortMemberUseCase implements IGetCohortMemberUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Mappers.cohortMember)
    private readonly cohortMemberMapper: IMapper<CohortMember, CohortMemberDTO>,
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

    const existingCohortMember = await this.cohortMemberRepo.get({
      cohortId: args.cohortId,
      studentId: args.studentId,
    })

    if (!existingCohortMember) {
      return Left.create({
        code: "cohort_member_not_found" as const,
        message: await this.translator.t(
          "common.errors.cohort_member_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const mappedCohortMember =
      this.cohortMemberMapper.toDTO(existingCohortMember)
    return Right.create(mappedCohortMember)
  }
}
