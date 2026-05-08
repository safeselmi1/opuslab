import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { EventSchema } from "../../../database/mongo/models/event"
import { Mappers, Models, Repos } from "../../utils/constants"
import { EventMapper } from "./config/event.mapper"
import { EventRepo } from "./config/event.repo"

const eventModel = MongooseModule.forFeature([
  { name: Models.events, schema: EventSchema },
])

@Module({
  exports: [
    { provide: Repos.event, useClass: EventRepo },
    { provide: Mappers.event, useClass: EventMapper },
    eventModel,
  ],
  imports: [eventModel],
  providers: [
    { provide: Repos.event, useClass: EventRepo },
    { provide: Mappers.event, useClass: EventMapper },
  ],
})
export class EventModule {}
