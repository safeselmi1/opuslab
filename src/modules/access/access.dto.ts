export class AccessDTO {
  constructor(
    public readonly token: string,
    public readonly expiresIn: number,
  ) {}
}
