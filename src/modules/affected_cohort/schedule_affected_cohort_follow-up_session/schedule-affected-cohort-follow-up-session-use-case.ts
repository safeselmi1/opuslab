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
import { IFollowUpSessionRepo } from "../../follow-up_session/config/i-follow-up-session.repo"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IScheduleAffectedFollowUpSessionUseCase,
  ScheduleAffectedCohortFollowUpSessionArgs,
  ScheduleAffectedCohortFollowUpSessionResult,
} from "./i-schedule-affected-cohort-follow-up-session-use-case"

@Injectable()
export class ScheduleAffectedCohortFollowUpSessionUseCase
  implements IScheduleAffectedFollowUpSessionUseCase
{
  constructor(
    @Inject(Repos.cohort)
    private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.user)
    private readonly userRepo: IUserRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Repos.event) private readonly eventRepo: IEventRepo,
    @Inject(Providers.googleCalendar)
    private readonly googleCalendar: GoogleCalendar,
    @Inject(Repos.eventAttendee)
    private readonly eventAttendeeRepo: IEventAttendeeRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ScheduleAffectedCohortFollowUpSessionArgs,
  ): Promise<ScheduleAffectedCohortFollowUpSessionResult> {
    const { cohortId, endDate, instructorId, material, startDate, title } = args

    const existingCohort = await this.cohortRepo.getById(cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingInstructor = await this.cohortInstructorRepo.get({
      cohortId,
      instructorId,
    })

    if (!existingInstructor) {
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t("not_allowed_to_schedule_session"),
        status: HttpStatus.FORBIDDEN,
      })
    }

    if (existingCohort.status === "finished") {
      return Left.create({
        code: "cohort_finished" as const,
        message: await this.translator.t("cohort_finished"),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    const start = moment(startDate)
    const end = moment(endDate)

    if (end.isBefore(start)) {
      return Left.create({
        code: "invalid_date" as const,
        message: await this.translator.t(
          "common.errors.dates_must_be_chronological",
        ),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    if (start.isBefore(moment())) {
      return Left.create({
        code: "invalid_date" as const,
        message: await this.translator.t(
          "common.errors.start_date_must_be_in_future",
        ),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    if (material) {
      const existingPathItem = await this.pathItemRepo.get({
        entityId: material.materialId,
        pathId: existingCohort.path,
      })

      if (!existingPathItem) {
        return Left.create({
          code: "material_not_found" as const,
          message: await this.translator.t("common.errors.material_not_found"),
          status: HttpStatus.NOT_FOUND,
        })
      }

      const sessions = await this.followUpSessionRepo.listByCohortId(cohortId)
      const alreadyLinked = sessions.some(
        (s) => s.material === material.materialId,
      )

      if (alreadyLinked) {
        return Left.create({
          code: "material_already_linked" as const,
          message: await this.translator.t(
            "common.errors.material_already_linked",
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
      message: await this.translator.t(
        "common.success.follow_up_session_scheduled_successfully",
      ),
      payload: { followUpSessionId },
    })
  }
}
