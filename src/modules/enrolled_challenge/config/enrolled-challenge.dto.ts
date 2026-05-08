export class EnrolledChallengeDTO {
  constructor(
    public readonly student: string,
    public readonly challenge: string,
    public readonly score: number,
    public readonly passedTime: number,
    public readonly isCompleted: boolean,
    public readonly isRated: boolean,
    public readonly startedAt: Date,
    public readonly submittedAt?: Date,
    public readonly studentProjectURL?: string,
    public readonly feedbackDocumentURL?: string,
    public readonly projectType?: string,
  ) {}
}
