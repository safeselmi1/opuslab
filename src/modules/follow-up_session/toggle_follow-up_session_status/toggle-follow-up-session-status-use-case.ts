import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { IFollowUpSessionRepo } from "../config/i-follow-up-session.repo"
import {
  IToggleFollowUpSessionStatusUseCase,
  ToggleFollowUpSessionStatusArgs,
  ToggleFollowUpSessionStatusResult,
} from "./i-toggle-follow-up-session-status-use-case"

@Injectable()
export class ToggleFollowUpSessionStatusUseCase
  implements IToggleFollowUpSessionStatusUseCase
{
  constructor(
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ToggleFollowUpSessionStatusArgs,
  ): Promise<ToggleFollowUpSessionStatusResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingFollowUpSession = await this.followUpSessionRepo.getById(
      args.followUpSessionId,
    )

    if (!existingFollowUpSession)
      return Left.create({
        code: "follow-up_session_not_found" as const,
        message: await this.translator.t(
          "common.errors.follow_up_session_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    if (existingFollowUpSession.cohort !== existingCohort.cohortId)
      return Left.create({
        code: "follow-up_session_not_in_cohort" as const,
        message: await this.translator.t(
          "common.errors.follow_up_session_not_in_cohort",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    if (existingCohort.status === "finished")
      return Left.create({
        code: "cohort_finished" as const,
        message: await this.translator.t("common.errors.cohort_finished"),
        status: HttpStatus.BAD_REQUEST,
      })

    const start = moment(existingFollowUpSession.startDate)
    if (start.isBefore(moment.now()) && args.status === "done") {
      return Left.create({
        code: "invalid_follow-up_session_status_transition",
        message: await this.translator.t(
          "common.errors.invalid_follow-up_session_status_transition",
        ),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    await this.followUpSessionRepo.save({
      ...existingFollowUpSession,
      status: args.status,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.follow_up_session_status_updated_successfully",
      ),
      payload: {
        cohortId: args.cohortId,
        followUpSessionId: args.followUpSessionId,
      },
    })
  }
}
