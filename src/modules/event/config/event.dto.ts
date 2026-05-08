export type EventStatus = "canceled" | "ongoing" | "pending"

export class EventDTO {
  constructor(
    public readonly eventId: string,
    public readonly cohort: string,
    public readonly title: string,
    public readonly conferenceURL: string,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly status: EventStatus,
    public readonly googleEventId?: string,
    public readonly deletedAt?: Date,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
  ) {}
}
