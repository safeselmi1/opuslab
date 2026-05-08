export class CohortInstructor {
  constructor(
    public readonly cohort: string,
    public readonly instructor: string,
    public readonly affectedAt: Date,
    public readonly expelledAt?: Date,
  ) {}
}
