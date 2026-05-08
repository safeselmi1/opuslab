export class MaterialDTO {
  constructor(
    public readonly material: string,
    public readonly followUpSession: string,
    public readonly cohort: string,
    public readonly deadline: Date,
  ) {}
}
