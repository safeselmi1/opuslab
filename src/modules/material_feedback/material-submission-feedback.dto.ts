export class MaterialSubmissionFeedbackDTO {
  constructor(
    public readonly cohort: string,
    public readonly material: string,
    public readonly student: string,
    public readonly feedback: Array<{
      type: "file" | "link"
      url: string
    }>,
    public readonly score: number,
    public readonly survey: Record<string, number>,
    public readonly evaluatedAt: Date,
  ) {}
}
