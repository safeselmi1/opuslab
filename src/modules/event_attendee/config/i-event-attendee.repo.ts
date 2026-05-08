import { EventAttendee } from "./event-attendee.domain"

export interface IEventAttendeeRepo {
  getById(eventAttendeeId: string): Promise<EventAttendee | null>
  listByEventId(eventId: string): Promise<EventAttendee[]>
  save(eventAttendee: EventAttendee): Promise<void>
}
