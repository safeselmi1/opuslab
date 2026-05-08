import { BullModule } from "@nestjs/bull"
import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { Hash } from "../../../providers/hashing"
import { Events, Providers, Queues, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { MailModule } from "../../mail/mail.module"
import { NewUserExistModule } from "../../user/new_user_exist/new-user-exist.module"
import { UserModule } from "../../user/user.module"
import { CreateUserController } from "./create-user.controller"
import { CreateUserUseCase } from "./create-user-use-case"
import { UserCreatedConsumer } from "./user-created.consumer"
import { UserCreatedEvent } from "./user-created.event"

const createdUserQueue = BullModule.registerQueue({ name: Queues.userCreated })

@Module({
  controllers: [CreateUserController],
  imports: [
    createdUserQueue,
    AccessModule,
    UserModule,
    NewUserExistModule,
    MailModule,
  ],
  providers: [
    { provide: UseCases.createUser, useClass: CreateUserUseCase },
    { provide: Events.userCreated, useClass: UserCreatedEvent },
    { provide: Queues.userCreated, useClass: UserCreatedConsumer },
    { provide: Providers.hash, useClass: Hash },
  ],
})
export class CreateUserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreateUserController)
  }
}
