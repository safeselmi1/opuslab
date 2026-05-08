import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Room } from "./rooms.domain"
import { RoomDTO } from "./rooms.dto"

@Injectable()
export class RoomMapper implements IMapper<Room, RoomDTO> {
  toDomain(raw: any): Room {
    return new Room(
      raw._id.toString(),
      raw.creator.toString(),
      raw.slug,
      raw.label,
      raw.roomAvatarURL,
      raw.isPublic,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: Room): RoomDTO {
    return new RoomDTO(
      domain.roomId,
      domain.creator,
      domain.slug,
      domain.label,
      domain.roomAvatarURL,
      domain.isPublic,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: Room) {
    return {
      _id: new Types.ObjectId(domain.roomId),
      createdAt: domain.createdAt,
      creator: new Types.ObjectId(domain.creator),
      deletedAt: domain.deletedAt,
      isPublic: domain.isPublic,
      label: domain.label,
      roomAvatarURL: domain.roomAvatarURL,
      slug: domain.slug,
      updatedAt: domain.updatedAt,
    }
  }
}
