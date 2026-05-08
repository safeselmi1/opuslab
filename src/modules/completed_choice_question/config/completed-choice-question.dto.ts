export class CompletedChoiceQuestionDTO {
  constructor(
    public readonly path: string,
    public readonly student: string,
    public readonly quiz: string,
    public readonly choiceQuestion: string,
    public readonly studentAnswer: Array<number>,
    public readonly status: "correct" | "pending" | "skipped" | "wrong",
    public readonly takenHints: Array<number>,
    public readonly passedTime: number,
    public readonly score: number,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}
}
