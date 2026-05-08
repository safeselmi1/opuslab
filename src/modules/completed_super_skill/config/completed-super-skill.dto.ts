export class CompletedSuperSkillDTO {
  constructor(
    public readonly path: string,
    public readonly student: string,
    public readonly superSkill: string,
    public readonly isCompleted: boolean,
    public readonly passedTime: number,
    public readonly score: number,
    public readonly startedAt: Date,
    public readonly endedAt?: Date,
  ) {}
}
