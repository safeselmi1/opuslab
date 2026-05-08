export class MaterialSubmissionDTO {
  constructor(
    public readonly cohort: string,
    public readonly material: string,
    public readonly student: string,
    public readonly submission: Array<{
      type: "file" | "link"
      url: string
    }>,
    public readonly status: "late_submitted" | "on_time_submitted" | "pending",
    public readonly submittedAt: Date,
  ) {}
}
