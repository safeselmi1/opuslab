import { EventHubProducerClient } from "@azure/event-hubs"
import { Injectable } from "@nestjs/common"

export interface IEventHub {
  send(data: Record<string, any>): Promise<void>
}

class EventHubInstance {
  private static config = {
    connectionString: String(process.env.EVENT_HUB_CONNECTION_STRING),
    eventHubName: String(process.env.EVENT_HUB_NAME),
  }

  private static instance: EventHubProducerClient

  constructor() {}

  static getInstance(): EventHubProducerClient {
    if (!EventHubInstance.instance) {
      EventHubInstance.instance = new EventHubProducerClient(
        EventHubInstance.config.connectionString,
        EventHubInstance.config.eventHubName,
      )
    }

    return EventHubInstance.instance
  }
}

@Injectable()
export class EventHub implements IEventHub {
  private disableEventHub = Number(process.env.DISABLE_EVENT_HUB) === 1

  private producer = EventHubInstance.getInstance()

  async send(data: Record<string, any>) {
    if (!this.disableEventHub) {
      const batch = await this.producer.createBatch()
      batch.tryAdd({ body: data })
      await this.producer.sendBatch(batch)
    }
  }
}
