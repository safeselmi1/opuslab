export class Material {
  constructor(
    public readonly material: string,
    public readonly followUpSession: string,
    public readonly cohort: string,
    public readonly deadline: Date,
    public readonly deletedAt?: Date,
  ) {}
}
