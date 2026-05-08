import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { RoomDocument } from "../../../database/mongo/models/room"
import { formatPersistence } from "../../utils/format-persistence"
import { IRoomRepo } from "./i-rooms.repo"
import { Room } from "./rooms.domain"
import { RoomDTO } from "./rooms.dto"

@Injectable()
export class RoomRepo implements IRoomRepo {
  constructor(
    @InjectModel(Models.rooms) private readonly roomModel: Model<RoomDocument>,
    @Inject(Mappers.room) private readonly roomMapper: IMapper<Room, RoomDTO>,
  ) {}

  async getById(roomId: string): Promise<null | Room> {
    const room = await this.roomModel.findOne({
      _id: new Types.ObjectId(roomId),
      deletedAt: { $exists: false },
    })

    return room ? this.roomMapper.toDomain(room) : null
  }

  async listByCreatorId(creatorId: string): Promise<Array<Room>> {
    const rooms = await this.roomModel.find({
      creator: new Types.ObjectId(creatorId),
    })

    return rooms.map(this.roomMapper.toDomain)
  }

  async listPublic(): Promise<Array<Room>> {
    const rooms = await this.roomModel.find({
      deletedAt: { $exists: false },
      isPublic: true,
    })
    return rooms.map(this.roomMapper.toDomain)
  }

  async save(args: Room): Promise<void> {
    await this.roomModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.roomId) },
      formatPersistence(this.roomMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }
}
