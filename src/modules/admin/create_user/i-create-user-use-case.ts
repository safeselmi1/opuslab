import { Role } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import { SuccessMessage, UserAlreadyExist } from "../../../utils/types"

export type CreateUserResult = Either<UserAlreadyExist, SuccessMessage>

export interface ICreateUserUseCase {
  execute(args: NewUserArgs): Promise<CreateUserResult>
}

export type NewUserArgs = {
  email: string
  fullName: string
  password: string
  targetRole: Role
}
