import { Injectable } from "@nestjs/common"
import { calendar_v3, google } from "googleapis"

export interface IGoogleCalendar {
  create(args: CreateEventArgs): Promise<EventPayload>
  delete(eventId: string): Promise<void>
  update(args: UpdateEventArgs): Promise<void>
}

type CreateEventArgs = {
  attendees: Array<string>
  end: { dateTime: Date | string; timeZone: string }
  start: { dateTime: Date | string; timeZone: string }
  summary: string
}

type EventPayload = {
  conferenceURL: string
  eventId: string
}

type UpdateEventArgs = {
  attendes?: Array<string>
  end?: { dateTime: Date | string; timeZone: string }
  eventId: string
  start?: { dateTime: Date | string; timeZone: string }
  summary?: string
}

class GoogleApiCalendarInstance {
  private static instance: calendar_v3.Calendar
  constructor() {}

  static getInstance(): calendar_v3.Calendar {
    if (!GoogleApiCalendarInstance.instance) {
      const auth = new google.auth.JWT({
        email: process.env.MEETINGS_CLIENT_EMAIL,
        key: process.env.MEETINGS_PRIVATE_KEY,
        scopes: ["https://www.googleapis.com/auth/calendar"],
        subject: "info@opuslab-edtech.com",
      })

      GoogleApiCalendarInstance.instance = google.calendar({
        auth,
        version: "v3",
      })
    }

    return GoogleApiCalendarInstance.instance
  }
}

@Injectable()
export class GoogleCalendar implements IGoogleCalendar {
  private calendar = GoogleApiCalendarInstance.getInstance()

  async create(args: CreateEventArgs): Promise<EventPayload> {
    const calendarId = process.env.DEFAULT_GOOGLE_CALENDAR_ID
    const createdEvent = await this.calendar.events.insert({
      calendarId,
      conferenceDataVersion: 1,
      requestBody: {
        attendees: args.attendees.map((attendee) => ({ email: attendee })),
        conferenceData: {
          createRequest: {
            conferenceSolutionKey: { type: "hangoutsMeet" },
            requestId: "event-" + Date.now(),
          },
        },
        end: {
          dateTime:
            typeof args.end.dateTime === "string"
              ? new Date(args.end.dateTime).toISOString()
              : args.end.dateTime.toISOString(),
          timeZone: args.end.timeZone,
        },
        location: "Online",
        start: {
          dateTime:
            typeof args.start.dateTime === "string"
              ? new Date(args.start.dateTime).toISOString()
              : args.start.dateTime.toISOString(),
          timeZone: args.start.timeZone,
        },
        summary: args.summary,
      },
      sendUpdates: "all",
    })

    return {
      conferenceURL: createdEvent.data.htmlLink as string,
      eventId: createdEvent.data.id as string,
    }
  }

  async delete(eventId: string): Promise<void> {
    const calendarId = process.env.DEFAULT_GOOGLE_CALENDAR_ID
    await this.calendar.events.delete({
      calendarId,
      eventId,
      sendUpdates: "all",
    })
  }

  async update(args: UpdateEventArgs): Promise<void> {
    const calendarId = process.env.DEFAULT_GOOGLE_CALENDAR_ID

    await this.calendar.events.patch({
      calendarId,
      eventId: args.eventId,
      requestBody: Object.fromEntries(
        [
          [
            "attendees",
            args.attendes
              ? args.attendes.map((attendee) => ({
                  email: attendee,
                }))
              : undefined,
          ],
          ["end", args.end],
          ["start", args.start],
          ["summary", args.summary],
        ].filter((option) => !!option[1]),
      ),
      sendUpdates: "all",
    })
  }
}
