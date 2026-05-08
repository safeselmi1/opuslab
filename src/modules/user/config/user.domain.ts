import { Role } from "src/utils/constants"

export class User {
  constructor(
    public readonly userId: string,
    public readonly email: string,
    public readonly password: string,
    public readonly fullName: string,
    public readonly role: Role,
    public readonly avatarURL: string,
    public readonly preferredLanguage: string,
    public readonly isConfirmed: boolean,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt?: Date,
  ) {}
}
