export class Voucher {
  constructor(
    public readonly paths: Array<string>,
    public readonly student: string,
    public readonly code: string,
    public readonly expiresIn: Date,
    public readonly createdAt: Date,
    public readonly deleteAt?: Date,
  ) {}
}
