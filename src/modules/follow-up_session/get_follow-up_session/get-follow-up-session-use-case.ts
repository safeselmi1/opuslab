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
  GetFollowUpSessionArgs,
  GetFollowUpSessionResult,
  IGetFollowUpSessionUseCase,
} from "./i-get-follow-up-session-use-case"

@Injectable()
export class GetFollowUpSessionUseCase implements IGetFollowUpSessionUseCase {
  constructor(
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Mappers.followUpSession)
    private readonly followUpSessionMapper: IMapper<
      FollowUpSession,
      FollowUpSessionDTO
    >,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetFollowUpSessionArgs,
  ): Promise<GetFollowUpSessionResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort)
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingFollowUpSession = await this.followUpSessionRepo.getById(
      args.followUpSessionId,
    )

    if (!existingFollowUpSession) {
      return Left.create({
        code: "follow-up_session_not_found" as const,
        message: await this.translator.t(
          "common.errors.follow_up_session_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    if (existingFollowUpSession.cohort !== existingCohort.cohortId)
      return Left.create({
        code: "follow-up_session_not_in_cohort" as const,
        message: await this.translator.t(
          "common.errors.follow_up_session_not_in_cohort",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const mappedFollowUpSession = this.followUpSessionMapper.toDTO(
      existingFollowUpSession,
    )

    return Right.create(mappedFollowUpSession)
  }
}
