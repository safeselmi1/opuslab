export class CohortMemberDTO {
  constructor(
    public readonly cohort: string,
    public readonly student: string,
    public readonly joinedAt: Date,
  ) {}
}
