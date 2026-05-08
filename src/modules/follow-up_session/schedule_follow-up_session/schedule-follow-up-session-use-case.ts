import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment"
import * as momentTimeZone from "moment-timezone"
import { Translator } from "src/modules/translator/translator.service"

import { GoogleCalendar } from "../../../providers/google-calendar"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { ICohortMemberRepo } from "../../cohort_member/config/i-cohort-member.repo"
import { IEventRepo } from "../../event/config/i-event.repo"
import { IEventAttendeeRepo } from "../../event_attendee/config/i-event-attendee.repo"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { IFollowUpSessionRepo } from "../config/i-follow-up-session.repo"
import {
  IScheduleFollowUpSessionUseCase,
  ScheduleFollowUpSessionArgs,
  ScheduleFollowUpSessionResult,
} from "./i-schedule-follow-up-session-use-case"

@Injectable()
export class ScheduleFollowUpSessionUseCase
  implements IScheduleFollowUpSessionUseCase
{
  constructor(
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Providers.googleCalendar)
    private readonly googleCalendar: GoogleCalendar,
    @Inject(Repos.event) private readonly eventRepo: IEventRepo,
    @Inject(Repos.eventAttendee)
    private readonly eventAttendeeRepo: IEventAttendeeRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ScheduleFollowUpSessionArgs,
  ): Promise<ScheduleFollowUpSessionResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    if (existingCohort.status === "finished") {
      return Left.create({
        code: "cohort_finished" as const,
        message: await this.translator.t(
          "common.errors.cannot_schedule_session_finished_cohort",
        ),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    const start = moment(args.startDate)
    const end = moment(args.endDate)

    if (!start.isBefore(end)) {
      return Left.create({
        code: "invalid_date" as const,
        message: await this.translator.t("start_date_before_end_date" as const),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    if (start.isBefore(moment())) {
      return Left.create({
        code: "invalid_date" as const,
        message: await this.translator.t("invalid_start_date" as const),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    if (args.material) {
      const materialId = args.material.materialId
      const existingSessions = await this.followUpSessionRepo.listByCohortId(
        args.cohortId,
      )

      const isAlreadyLinked = existingSessions.some(
        (s) => s.material === materialId,
      )

      if (isAlreadyLinked) {
        return Left.create({
          code: "material_already_linked" as const,
          message: await this.translator.t(
            "common.errors.material_already_linked_to_session",
          ),
          status: HttpStatus.BAD_REQUEST,
        })
      }
    }

    const creationDate = new Date()
    const followUpSessionId = generateId()

    const members = await this.cohortMemberRepo.listByCohortId(args.cohortId)
    const instructors = await this.cohortInstructorRepo.listByCohortId(
      args.cohortId,
    )

    const attendees = [] as Array<{
      email: string
      role: string
      userId: string
    }>

    for (const member of members) {
      const existingUser = await this.userRepo.getById(member.student)

      if (existingUser)
        attendees.push({
          email: existingUser.email,
          role: "Student",
          userId: existingUser.userId,
        })
    }

    for (const instructor of instructors) {
      const existingUser = await this.userRepo.getById(instructor.instructor)
      if (existingUser)
        attendees.push({
          email: existingUser.email,
          role: "instructor",
          userId: existingUser.userId,
        })
    }

    const offsetInMinutes = new Date().getTimezoneOffset()
    const timeZone = momentTimeZone.tz.names().filter((zone) => {
      return momentTimeZone.tz(zone).utcOffset() === offsetInMinutes
    })[0]

    const calendarEvent = await this.googleCalendar.create({
      attendees: attendees.map((attendee) => attendee.email),
      end: { dateTime: args.endDate, timeZone },
      start: { dateTime: args.startDate, timeZone: timeZone },
      summary: args.title,
    })

    const eventId = generateId()
    await this.eventRepo.save({
      cohort: existingCohort.cohortId,
      conferenceURL: calendarEvent.conferenceURL,
      createdAt: creationDate,
      endDate: args.endDate,
      eventId,
      googleEventId: calendarEvent.eventId,
      startDate: args.startDate,
      status: "pending",
      title: args.title,
      updatedAt: creationDate,
    })

    for (const attendee of attendees) {
      await this.eventAttendeeRepo.save({
        attendee: attendee.userId,
        createdAt: creationDate,
        eventAttendeeId: generateId(),
        eventId,
        role: "student",
        updatedAt: creationDate,
      })
    }

    await this.followUpSessionRepo.save({
      cohort: args.cohortId,
      createdAt: creationDate,
      endDate: args.endDate,
      event: eventId,
      followUpSessionId,
      material: args.material?.materialId,
      startDate: args.startDate,
      status: "pending",
      title: args.title,
      updatedAt: creationDate,
    })

    if (args.material) {
      await this.materialRepo.save({
        cohort: args.cohortId,
        deadline: args.material.deadline,
        followUpSession: followUpSessionId,
        material: args.material.materialId,
      })
    }

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("follow_up_session-created" as const),
      payload: { followUpSessionId },
    })
  }
}
