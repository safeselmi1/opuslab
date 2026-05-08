export class RefreshToken {
  constructor(
    public readonly token: string,
    public readonly owner: string,
    public readonly expiresIn: Date,
  ) {}
}
