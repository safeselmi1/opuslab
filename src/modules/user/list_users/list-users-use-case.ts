import { Inject, Injectable } from "@nestjs/common"
import { User } from "src/modules/user/config/user.domain"
import { UserDTO } from "src/modules/user/config/user.dto"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { IUserRepo } from "../config/i-user.repo"
import {
  IListUsersUseCase,
  ListUsersArgs,
  ListUsersResult,
} from "./i-list-users-use-case"

@Injectable()
export class ListUsersUseCase implements IListUsersUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Mappers.user) private readonly userMapper: IMapper<User, UserDTO>,
  ) {}

  async execute(args: ListUsersArgs): Promise<ListUsersResult> {
    const users = await this.userRepo.list({ role: args.role })
    const mappedUsers = users.map(this.userMapper.toDTO)
    return Right.create(mappedUsers)
  }
}
