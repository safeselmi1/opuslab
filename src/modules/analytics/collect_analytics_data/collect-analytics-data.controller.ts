import {
  Body,
  Controller,
  Headers,
  Inject,
  Post,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { EventHub } from "../../../providers/event-hub"
import { Providers, Role, Routes } from "../../../utils/constants"
import {
  AnalyticsDataDto,
  AnalyticsDataPipe,
} from "./collect-analytics-data-args"

@Controller(Routes.analytics)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CollectAnalyticsDataController {
  constructor(@Inject(Providers.eventHub) private eventHub: EventHub) {}

  @Post()
  async collectAnalyticsData(
    @Body("userId") studentId: string,
    @Headers("user-agent") userAgent: string,
    @Body(AnalyticsDataPipe) data: AnalyticsDataDto,
  ) {
    await this.eventHub.send({
      activity: data.activity,
      createdAt: new Date(),
      payload: {
        idleDuration: data.activity === "idle" ? data.idleDuration : undefined,
        initiatedAt: data.initiatedAt,
        pathname: data.pathname,
        startedAt: data.activity === "idle" ? data.startedAt : undefined,
        userAgent,
        userId: studentId,
        visibilityState:
          data.activity === "change-visibility"
            ? data.visibilityState
            : undefined,
      },
    })
  }
}
