import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"
import { ConfirmedGuard } from "src/common/confirmed.guard"
import { RoleGuard } from "src/common/role.guard"
import { Role, Routes, UseCases } from "src/utils/constants"

import { IRoomService } from "./i-rooms.services"
import { CreatedRoomArgs } from "./validators/create-room"
import { UpdateRoomArgs } from "./validators/update-room"

@Controller(Routes.rooms)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student, Role.instructor))
export class RoomController {
  constructor(
    @Inject(UseCases.room) private readonly roomService: IRoomService,
  ) {}

  @Post()
  async createRoom(@Body() args: CreatedRoomArgs, @Res() res: Response) {
    const createdRoom = await this.roomService.createRoom({
      ...args,
      creatorId: args.userId,
    })
    if (createdRoom.isRight())
      return res
        .status(HttpStatus.CREATED)
        .json({ createdRoom: createdRoom.value })
  }

  @Get(":roomId")
  async getRoom(
    @Param("roomId") roomId: string,
    @Body("userId") userId: string,
  ) {
    const room = await this.roomService.getRoom({ roomId, userId })
    if (room.isLeft()) {
      const { code, message, status } = room.error
      throw new HttpException({ code, message }, status)
    }

    return { room: room.value }
  }

  @Get(Routes.public)
  async listPublicRooms() {
    const rooms = await this.roomService.listPublicRooms()
    if (rooms.isRight()) return { rooms: rooms.value }
  }

  @Put(":roomId")
  async updateRoom(
    @Param("roomId") roomId: string,
    @Body() args: UpdateRoomArgs,
  ) {
    const room = await this.roomService.updateRoom({
      ...args,
      creatorId: args.userId,
      roomId,
    })
    if (room.isLeft()) {
      const { code, message, status } = room.error
      throw new HttpException({ code, message }, status)
    }

    return { room: room.value }
  }
}
