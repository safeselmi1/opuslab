export class EdgeDTO {
  constructor(
    public readonly edgeId: string,
    public readonly source: string,
    public readonly target: string,
  ) {}
}
