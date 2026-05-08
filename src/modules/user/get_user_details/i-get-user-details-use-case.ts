import { Either } from "../../../utils/either"
import { UserNotFound } from "../../../utils/types"
import { UserDTO } from "../config/user.dto"

export type GetUserDetailsResult = Either<UserNotFound, UserDTO>

export interface IGetUserDetailsUseCase {
  execute(userId: string): Promise<GetUserDetailsResult>
}
