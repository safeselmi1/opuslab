export class FollowUpSessionDTO {
  constructor(
    public readonly followUpSessionId: string,
    public readonly cohort: string,
    public readonly event: string,
    public readonly title: string,
    public readonly status: "canceled" | "done" | "ongoing" | "pending",
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly updatedAt: Date,
    public readonly createdAt: Date,
    public readonly material?: string,
    public readonly deletedAt?: Date,
  ) {}
}
