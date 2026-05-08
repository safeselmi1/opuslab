export class Cohort {
  constructor(
    public readonly cohortId: string,
    public readonly path: string,
    public readonly name: string,
    public readonly status: "finished" | "incoming" | "ongoing",
    public readonly studentsCount: number,
    public readonly instructorsCount: number,
    public readonly startDate: Date,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt?: Date,
    public readonly endDate?: Date,
  ) {}
}
