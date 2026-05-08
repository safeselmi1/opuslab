import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { FollowUpSession } from "../../follow-up_session/config/follow-up-session.domain"
import { FollowUpSessionDTO } from "../../follow-up_session/config/follow-up-session.dto"
import { IFollowUpSessionRepo } from "../../follow-up_session/config/i-follow-up-session.repo"
import {
  IListAffectedCohortFollowUpSessionsUseCase,
  ListAffectedCohortFollowUpSessionsArgs,
  ListAffectedCohortFollowUpSessionsResult,
} from "./i-list-affected-cohort-follow-up-sessions-use-case"

@Injectable()
export class ListAffectedCohortFollowUpSessionsUseCase
  implements IListAffectedCohortFollowUpSessionsUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Mappers.followUpSession)
    private readonly followUpSessionMapper: IMapper<
      FollowUpSession,
      FollowUpSessionDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListAffectedCohortFollowUpSessionsArgs,
  ): Promise<ListAffectedCohortFollowUpSessionsResult> {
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
        message: await this.translator.t(
          "common.errors.instructor_no_access_to_cohort",
        ),
        status: HttpStatus.FORBIDDEN,
      })
    }

    const followUpSessions = await this.followUpSessionRepo.listByCohortId(
      args.cohortId,
    )

    const mappedFollowUpSessions = followUpSessions.map(
      this.followUpSessionMapper.toDTO,
    )

    return Right.create(mappedFollowUpSessions)
  }
}
