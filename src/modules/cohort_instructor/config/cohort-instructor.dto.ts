export class CohortInstructorDTO {
  constructor(
    public readonly cohort: string,
    public readonly instructor: string,
    public readonly affectedAt: Date,
  ) {}
}
