export class VoucherRequestDTO {
  constructor(
    public readonly voucherRequestId: string,
    public readonly student: string,
    public readonly paths: Array<string>,
    public readonly status: "accepted" | "denied" | "pending",
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly reason?: string,
  ) {}
}
