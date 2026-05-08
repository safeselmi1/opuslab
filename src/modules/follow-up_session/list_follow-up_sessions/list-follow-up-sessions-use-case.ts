import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { FollowUpSession } from "../config/follow-up-session.domain"
import { FollowUpSessionDTO } from "../config/follow-up-session.dto"
import { IFollowUpSessionRepo } from "../config/i-follow-up-session.repo"
import {
  IListFollowUpSessionsUseCase,
  ListFollowUpSessionsResult,
} from "./i-list-follow-up-sessions-use-case"

@Injectable()
export class ListFollowUpSessionsUseCase
  implements IListFollowUpSessionsUseCase
{
  constructor(
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Mappers.followUpSession)
    private readonly followUpSessionMapper: IMapper<
      FollowUpSession,
      FollowUpSessionDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(cohortId: string): Promise<ListFollowUpSessionsResult> {
    const existingCohort = await this.cohortRepo.getById(cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const followUpSessions =
      await this.followUpSessionRepo.listByCohortId(cohortId)

    const mappedFollowUpSessions = followUpSessions.map(
      this.followUpSessionMapper.toDTO,
    )

    return Right.create(mappedFollowUpSessions)
  }
}
