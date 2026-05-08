export class CompletedCheckpointFeedbackDTO {
  constructor(
    public readonly path: string,
    public readonly checkpoint: string,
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
