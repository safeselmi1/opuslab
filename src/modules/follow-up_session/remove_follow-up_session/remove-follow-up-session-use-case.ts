import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { GoogleCalendar } from "../../../providers/google-calendar"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { IEventRepo } from "../../event/config/i-event.repo"
import { IEventAttendeeRepo } from "../../event_attendee/config/i-event-attendee.repo"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { IFollowUpSessionRepo } from "../config/i-follow-up-session.repo"
import {
  IRemoveFollowUpSessionUseCase,
  RemoveFollowUpSessionArgs,
  RemoveFollowUpSessionResult,
} from "./i-remove-follow-up-session-use-case"

@Injectable()
export class RemoveFollowUpSessionUseCase
  implements IRemoveFollowUpSessionUseCase
{
  constructor(
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Providers.googleCalendar)
    private readonly googleCalendar: GoogleCalendar,
    @Inject(Repos.event) private readonly eventRepo: IEventRepo,
    @Inject(Repos.eventAttendee)
    private readonly eventAttendeeRepo: IEventAttendeeRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: RemoveFollowUpSessionArgs,
  ): Promise<RemoveFollowUpSessionResult> {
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

    const deletionDate = new Date()
    const isOngoing =
      existingFollowUpSession.startDate <= deletionDate &&
      deletionDate <= existingFollowUpSession.endDate

    if (existingFollowUpSession.status === "done" || isOngoing) {
      return Left.create({
        code: "follow_up_session_is_ongoing_or_done" as const,
        message: await this.translator.t(
          "common.errors.follow_up_session_is_ongoing_or_done",
        ),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    if (existingCohort.status === "finished") {
      return Left.create({
        code: "cohort_finished" as const,
        message: await this.translator.t("common.errors.cohort_finished"),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    const existingEvent = await this.eventRepo.getById(
      existingFollowUpSession.event,
    )

    if (!existingEvent)
      return Left.create({
        code: "event_not_found" as const,
        message: await this.translator.t("common.errors.event_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    await this.followUpSessionRepo.save({
      ...existingFollowUpSession,
      deletedAt: deletionDate,
    })

    if (existingFollowUpSession.material) {
      const existingMaterial = await this.materialRepo.get({
        cohortId: args.cohortId,
        materialId: existingFollowUpSession.material,
      })

      if (existingMaterial)
        await this.materialRepo.save({
          ...existingMaterial,
          deletedAt: deletionDate,
        })
    }

    if (existingEvent.googleEventId) {
      await this.googleCalendar.delete(existingEvent.googleEventId)
    }

    await this.eventRepo.save({
      ...existingEvent,
      deletedAt: deletionDate,
    })

    const attendees = await this.eventAttendeeRepo.listByEventId(
      existingEvent.eventId,
    )

    for (const attendee of attendees) {
      await this.eventAttendeeRepo.save({
        ...attendee,
        deletedAt: deletionDate,
      })
    }

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "follow_up_session_deleted_successfully",
      ),
      payload: { followUpSessionId: args.followUpSessionId },
    })
  }
}
