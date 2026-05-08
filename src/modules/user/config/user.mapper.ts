import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { User } from "./user.domain"
import { UserDTO } from "./user.dto"

@Injectable()
export class UserMapper implements IMapper<User, UserDTO> {
  toDomain(raw: any): User {
    return new User(
      raw._id.toString(),
      raw.email,
      raw.password,
      raw.fullName,
      raw.role,
      raw.avatarURL,
      raw.preferredLanguage,
      raw.isConfirmed,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: User): UserDTO {
    return new UserDTO(
      domain.userId,
      domain.email,
      domain.fullName,
      domain.role,
      domain.avatarURL,
      domain.preferredLanguage,
      domain.isConfirmed,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: User) {
    return {
      _id: new Types.ObjectId(domain.userId),
      avatarURL: domain.avatarURL,
      createdAt: domain.createdAt,
      deletedAt: domain.deletedAt,
      email: domain.email,
      fullName: domain.fullName,
      isConfirmed: domain.isConfirmed,
      password: domain.password,
      preferredLanguage: domain.preferredLanguage,
      role: domain.role,
      updatedAt: domain.updatedAt,
    }
  }
}
