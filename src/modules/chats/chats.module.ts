import { Module } from "@nestjs/common"

import { AccessModule } from "../access/access.module"
import { CacheModule } from "../cache/cache.module"
import { MemberModule } from "../members/member.module"
import { MessageModule } from "../messages/message.module"
import { RoomsModule } from "../rooms/rooms.module"
import { UserModule } from "../user/user.module"
import { ChatGateway } from "./chats.gateway"

@Module({
  imports: [
    AccessModule,
    UserModule,
    MemberModule,
    RoomsModule,
    CacheModule,
    MessageModule,
  ],
  providers: [ChatGateway],
})
export class ChatsModule {}
