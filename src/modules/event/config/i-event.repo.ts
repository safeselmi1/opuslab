import { Event } from "./event.domain"

export type EventStatus = "canceled" | "done" | "ongoing" | "pending"

export interface IEventRepo {
  getById(eventId: string): Promise<Event | null>
  listForInstructor(userId: string, filters: ListEventFilters): Promise<Event[]>
  listForStudent(userId: string, filters: ListEventFilters): Promise<Event[]>
  save(event: Event): Promise<void>
}

export type ListEventFilters = {
  cohort?: string
  endDate?: Date
  startDate?: Date
  status?: EventStatus[]
}
