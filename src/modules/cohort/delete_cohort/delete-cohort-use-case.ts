import { HttpStatus, Inject } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { GoogleCalendar } from "../../../providers/google-calendar"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEventRepo } from "../../event/config/i-event.repo"
import { IFollowUpSessionRepo } from "../../follow-up_session/config/i-follow-up-session.repo"
import { ICohortRepo } from "../config/i-cohort.repo"
import {
  DeleteCohortResult,
  IDeleteCohortUseCase,
} from "./i-delete-cohort-use-case"

export class DeleteCohortUseCase implements IDeleteCohortUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Repos.event) private readonly eventRepo: IEventRepo,
    @Inject(Providers.googleCalendar)
    private readonly translator: Translator,
  ) {}

  async execute(cohortId: string): Promise<DeleteCohortResult> {
    const existingCohort = await this.cohortRepo.getById(cohortId)

    if (!existingCohort) {
      return Left.create({
        code: "cohort_status_is_ongoing_or_finished" as const,
        message: await this.translator.t("cohort_cannot_be_deleted"),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    if (existingCohort.status !== "incoming") {
      return Left.create({
        code: "cohort_status_is_ongoing_or_finished" as const,
        message: await this.translator.t("cohort_cannot_be_deleted"),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    const followUpSessions =
      await this.followUpSessionRepo.listByCohortId(cohortId)

    const deletionDate = new Date()

    for (const followUpSession of followUpSessions) {
      const existingEvent = await this.eventRepo.getById(followUpSession.event)
      if (existingEvent) {
        await this.eventRepo.save({ ...existingEvent, deletedAt: deletionDate })
      }
    }

    await this.cohortRepo.save({ ...existingCohort, deletedAt: deletionDate })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("cohort_deleted_successfully"),
      payload: { cohortId },
    })
  }
}
