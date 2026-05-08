import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"
import { User } from "src/modules/user/config/user.domain"
import { UserDTO } from "src/modules/user/config/user.dto"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IUserRepo } from "../config/i-user.repo"
import {
  GetUserDetailsResult,
  IGetUserDetailsUseCase,
} from "./i-get-user-details-use-case"

@Injectable()
export class GetUserDetailsUseCase implements IGetUserDetailsUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Mappers.user) private readonly userMapper: IMapper<User, UserDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(userId: string): Promise<GetUserDetailsResult> {
    const existingUser = await this.userRepo.getById(userId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedUser = this.userMapper.toDTO(existingUser)
    return Right.create(mappedUser)
  }
}
