import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { UserDocument } from "../../../../database/mongo/models/user"
import { formatPersistence } from "../../../utils/format-persistence"
import { IUserRepo, ListUsersArgs } from "./i-user.repo"
import { User } from "./user.domain"
import { UserDTO } from "./user.dto"

@Injectable()
export class UserRepo implements IUserRepo {
  constructor(
    @InjectModel(Models.users) private readonly userModel: Model<UserDocument>,
    @Inject(Mappers.user) private readonly userMapper: IMapper<User, UserDTO>,
  ) {}

  async getByEmail(email: string): Promise<null | User> {
    const existingUser = await this.userModel.findOne({
      deletedAt: { $exists: false },
      email,
    })

    return existingUser ? this.userMapper.toDomain(existingUser) : null
  }

  async getById(userId: string): Promise<null | User> {
    const existingUser = await this.userModel.findOne({
      _id: new Types.ObjectId(userId),
      deletedAt: { $exists: false },
    })

    return existingUser ? this.userMapper.toDomain(existingUser) : null
  }

  async list(args?: ListUsersArgs): Promise<Array<User>> {
    let query = this.userModel.find({ deletedAt: { $exists: false } })
    if (args?.role) query = query.find({ role: args.role })

    const users = await query.exec()
    return users.map(this.userMapper.toDomain)
  }
  async save(args: User): Promise<User> {
    const savedUser = await this.userModel.findOneAndUpdate(
      { _id: new Types.ObjectId(args.userId) },
      formatPersistence(this.userMapper.toPersistence(args)),
      { new: true, upsert: true },
    )

    return this.userMapper.toDomain(savedUser)
  }
}
