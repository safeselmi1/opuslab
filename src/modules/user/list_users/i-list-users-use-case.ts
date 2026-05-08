import { Either } from "../../../utils/either"
import { UserDTO } from "../config/user.dto"

export interface IListUsersUseCase {
  execute(args: ListUsersArgs): Promise<ListUsersResult>
}
export type ListUsersArgs = { role?: string }

export type ListUsersResult = Either<never, Array<UserDTO>>
