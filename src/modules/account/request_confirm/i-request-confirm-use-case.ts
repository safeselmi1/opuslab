import { Either } from "../../../utils/either"
import { InvalidOperation, SuccessMessage } from "../../../utils/types"

export interface IRequestConfirmUseCase {
  execute(loggedUserId: string): Promise<RequestConfirmResult>
}

export type RequestConfirmResult = Either<InvalidOperation, SuccessMessage>
