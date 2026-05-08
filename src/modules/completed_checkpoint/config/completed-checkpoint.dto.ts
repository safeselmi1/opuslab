export class CompletedCheckpointDTO {
  constructor(
    public readonly path: string,
    public readonly student: string,
    public readonly checkpoint: string,
    public readonly submission: Array<{
      type: "file" | "link"
      url: string
    }>,
    public readonly isCompleted: boolean,
    public readonly passedTime: number,
    public readonly score: number,
    public readonly startedAt: Date,
    public readonly submittedAt?: Date,
  ) {}
}
