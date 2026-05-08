import { HttpStatus } from "@nestjs/common"
import { Either } from "src/utils/either"
import { PrivateRoom, RoomNotFound } from "src/utils/types"

import { RoomDTO } from "./rooms.dto"

export type CreateRoomArgs = {
  creatorId: string
  isPublic: boolean
  label: string
  roomAvatarURL: string
  slug: string
}

export type CreateRoomResult = Either<never, RoomDTO>

export type GetRoomArgs = {
  roomId: string
  userId: string
}

export type GetRoomResult = Either<PrivateRoom | RoomNotFound, RoomDTO>

export interface IRoomService {
  createRoom(args: CreateRoomArgs): Promise<CreateRoomResult>
  getRoom(args: GetRoomArgs): Promise<GetRoomResult>
  listPublicRooms(): Promise<ListRoomsResult>
  updateRoom(args: UpdateRoomArgs): Promise<UpdateRoomResult>
}

export type ListRoomsResult = Either<never, Array<RoomDTO>>

export type NotRoomCreator = {
  code: "not_room_creator"
  message: string
  status: HttpStatus.FORBIDDEN
}

export type UpdateRoomArgs = {
  creatorId: string
  isPublic?: boolean
  label?: string
  roomAvatarURL?: string
  roomId: string
}

export type UpdateRoomResult = Either<NotRoomCreator | RoomNotFound, RoomDTO>
