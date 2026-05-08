import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment"
import * as momentTimeZone from "moment-timezone"
import { Translator } from "src/modules/translator/translator.service"

import { GoogleCalendar } from "../../../providers/google-calendar"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { IEventRepo } from "../../event/config/i-event.repo"
import { IFollowUpSessionRepo } from "../config/i-follow-up-session.repo"
import {
  IRescheduleFollowUpSessionUseCase,
  RescheduleFollowUpSessionArgs,
  RescheduleFollowUpSessionResult,
} from "./i-reschedule-follow-up-session-use-case"

@Injectable()
export class RescheduleFollowUpSessionUseCase
  implements IRescheduleFollowUpSessionUseCase
{
  constructor(
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Providers.googleCalendar)
    private readonly googleCalendar: GoogleCalendar,
    @Inject(Repos.event) private readonly eventRepo: IEventRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: RescheduleFollowUpSessionArgs,
  ): Promise<RescheduleFollowUpSessionResult> {
    const { cohortId, endDate, followUpSessionId, startDate } = args

    const existingCohort = await this.cohortRepo.getById(cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingFollowUpSession =
      await this.followUpSessionRepo.getById(followUpSessionId)
    if (!existingFollowUpSession) {
      return Left.create({
        code: "follow-up_session_not_found" as const,
        message: await this.translator.t(
          "common.errors.follow_up_session_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    if (existingFollowUpSession.cohort !== existingCohort.cohortId) {
      return Left.create({
        code: "follow-up_session_not_in_cohort" as const,
        message: await this.translator.t(
          "common.errors.follow_up_session_not_in_cohort",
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

    const start = moment(args.startDate)
    const end = moment(args.endDate)

    if (end.isBefore(start)) {
      return Left.create({
        code: "invalid_date" as const,
        message: await this.translator.t("common.errors.invalid_date"),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    if (start.isBefore(moment())) {
      return Left.create({
        code: "invalid_date" as const,
        message: await this.translator.t("common.errors.invalid_date"),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    const isOngoing =
      moment(existingFollowUpSession.startDate) <= moment() &&
      moment() <= moment(existingFollowUpSession.endDate)

    if (existingFollowUpSession.status === "done" || isOngoing) {
      return Left.create({
        code: "follow_up_session_is_ongoing_or_done" as const,
        message: await this.translator.t(
          "common.errors.follow_up_session_is_ongoing_or_done",
        ),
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

    const offsetInMinutes = new Date().getTimezoneOffset()
    const timeZone = momentTimeZone.tz.names().filter((zone) => {
      return momentTimeZone.tz(zone).utcOffset() === offsetInMinutes
    })[0]

    await this.googleCalendar.update({
      end: { dateTime: args.endDate, timeZone },
      eventId: existingEvent.eventId,
      start: { dateTime: args.startDate, timeZone: timeZone },
    })

    await this.followUpSessionRepo.save({
      ...existingFollowUpSession,
      endDate,
      startDate,
      updatedAt: new Date(),
    })

    await this.eventRepo.save({
      cohort: existingCohort.cohortId,
      conferenceURL: existingEvent.conferenceURL,
      createdAt: existingEvent.createdAt,
      endDate: args.endDate,
      eventId: existingEvent.eventId,
      googleEventId: existingEvent.googleEventId,
      startDate: args.startDate,
      status: existingEvent.status,
      title: existingEvent.title,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.follow_up_session_rescheduled_successfully",
      ),
      payload: {
        cohortId,
        followUpSessionId,
      },
    })
  }
}
