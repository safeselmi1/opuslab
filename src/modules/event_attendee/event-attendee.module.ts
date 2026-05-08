import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { EventAttendeeSchema } from "../../../database/mongo/models/event-attendee"
import { Mappers, Models, Repos } from "../../utils/constants"
import { EventAttendeeMapper } from "./config/event-attendee.mapper"
import { EventAttendeeRepo } from "./config/event-attendee.repo"

const eventAttendeeModel = MongooseModule.forFeature([
  { name: Models.events, schema: EventAttendeeSchema },
])

@Module({
  exports: [
    { provide: Repos.eventAttendee, useClass: EventAttendeeRepo },
    { provide: Mappers.eventAttendee, useClass: EventAttendeeMapper },
  ],
  imports: [
    MongooseModule.forFeature([
      { name: Models.eventAttendees, schema: EventAttendeeSchema },
    ]),
  ],
  providers: [
    { provide: Repos.eventAttendee, useClass: EventAttendeeRepo },
    { provide: Mappers.eventAttendee, useClass: EventAttendeeMapper },
  ],
})
export class EventAttendeeModule {}
