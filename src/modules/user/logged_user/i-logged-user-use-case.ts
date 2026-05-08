import { Either } from "../../../utils/either"
import { UserNotFound } from "../../../utils/types"
import { UserDTO } from "../config/user.dto"

export type GetLoggedUserResult = Either<UserNotFound, UserDTO>

export interface ILoggedUserUseCase {
  execute(loggedUserId: string): Promise<GetLoggedUserResult>
}
