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
  IListCohortMembersUseCase,
  ListCohortMembersResult,
} from "./i-list-cohort-members-use-case"

@Injectable()
export class ListCohortMembersUseCase implements IListCohortMembersUseCase {
  constructor(
    @Inject(Repos.cohort)
    private readonly cohortRepo: ICohortRepo,
    @Inject(Mappers.cohortMember)
    private readonly cohortMemberMapper: IMapper<CohortMember, CohortMemberDTO>,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    private readonly translator: Translator,
  ) {}

  async execute(cohortId: string): Promise<ListCohortMembersResult> {
    const cohort = await this.cohortRepo.getById(cohortId)
    if (!cohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const members = await this.cohortMemberRepo.listByCohortId(cohortId)
    const mappedMembers = members.map((member) =>
      this.cohortMemberMapper.toDTO(member),
    )

    return Right.create(mappedMembers)
  }
}
