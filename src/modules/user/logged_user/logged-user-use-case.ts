import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IUserRepo } from "../config/i-user.repo"
import { User } from "../config/user.domain"
import { UserDTO } from "../config/user.dto"
import {
  GetLoggedUserResult,
  ILoggedUserUseCase,
} from "./i-logged-user-use-case"

@Injectable()
export class LoggedUserUseCase implements ILoggedUserUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Mappers.user) private readonly userMapper: IMapper<User, UserDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(loggedUserId: string): Promise<GetLoggedUserResult> {
    const existingUser = await this.userRepo.getById(loggedUserId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t(
          "common.errors.requested_user_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedUser = this.userMapper.toDTO(existingUser)
    return Right.create(mappedUser)
  }
}
