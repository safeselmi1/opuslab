export class CohortMember {
  constructor(
    public readonly cohort: string,
    public readonly student: string,
    public readonly joinedAt: Date,
    public readonly expelledAt?: Date,
  ) {}
}
