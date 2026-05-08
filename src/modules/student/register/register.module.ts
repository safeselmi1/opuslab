import { Module } from "@nestjs/common"
import { Hash } from "src/providers/hashing"
import { Providers, UseCases } from "src/utils/constants"

import { AccessModule } from "../../access/access.module"
import { NewUserExistModule } from "../../user/new_user_exist/new-user-exist.module"
import { UserModule } from "../../user/user.module"
import { StudentController } from "./register.controller"
import { StudentService } from "./register-use-case"

@Module({
  controllers: [StudentController],
  imports: [UserModule, AccessModule, NewUserExistModule],
  providers: [
    { provide: UseCases.student, useClass: StudentService },
    { provide: Providers.hash, useClass: Hash },
  ],
})
export class RegisterModule {}
