export class EventAttendeeDTO {
  constructor(
    public readonly eventAttendeeId: string,
    public readonly eventId: string,
    public readonly attendee: string,
    public readonly role: "instructor" | "student",
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt?: Date,
  ) {}
}
