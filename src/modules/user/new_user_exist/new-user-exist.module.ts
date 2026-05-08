import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { Events, Queues } from "../../../utils/constants"
import { CacheModule } from "../../cache/cache.module"
import { MailModule } from "../../mail/mail.module"
import { UserModule } from "../user.module"
import { NewUserExistConsumer } from "./new-user-exist.consumer"
import { NewUserExistEvent } from "./new-user-exist.event"

const newUserExistQueue = BullModule.registerQueue({
  name: Queues.newUserExist,
})

@Module({
  exports: [{ provide: Events.newUserExist, useClass: NewUserExistEvent }],
  imports: [newUserExistQueue, MailModule, UserModule, CacheModule],
  providers: [
    { provide: Queues.newUserExist, useClass: NewUserExistConsumer },
    { provide: Events.newUserExist, useClass: NewUserExistEvent },
  ],
})
export class NewUserExistModule {}
