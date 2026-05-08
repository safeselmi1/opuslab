import {
  CanActivate,
  ExecutionContext,
  Injectable,
  mixin,
} from "@nestjs/common"
import { Request } from "express"
import { Role } from "src/utils/constants"

export const RoleGuard = (...targetRoles: Array<Role>) => {
  @Injectable()
  class RoleGuardMixin implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
      const request = context.switchToHttp().getRequest<Request>()
      const {
        loggedUser: { role },
      } = request.body
      return targetRoles.includes(role as Role)
    }
  }

  return mixin(RoleGuardMixin)
}
