import { TextContent } from "../../../utils/types"

export interface IListJoinedCohortEventsUseCase {
  execute(
    args: ListJoinedCohortEventsArgs,
  ): Promise<ListJoinedCohortEventsResult>
}

export type ListJoinedCohortEventsArgs = {
  cohort: string
  preferredLanguage?: string
  studentId: string
}

export type ListJoinedCohortEventsResult = Array<Event>

export interface Material {
  cohort: string
  createdAt: Date
  deadline: Date
  followUpSession: string
  material?: Checkpoint
  updatedAt: Date
}

export interface User {
  avatarURL: string
  createdAt: Date
  email: string
  fullName: string
  isConfirmed: boolean
  preferredLanguage: string
  role: "admin" | "instructor" | "student"
  updatedAt: Date
  userId: string
}

interface Checkpoint {
  checkpointId: string
  createdAt: Date
  defaultLanguage: string
  difficulty: number
  label: Array<TextContent>
  metaTags: Array<Array<TextContent>>
  score: number
  slug: string
  updatedAt: Date
}

interface Cohort {
  cohortId: string
  createdAt: Date
  endDate?: Date
  instructorsCount: number
  name: string
  path: string
  pathDescription?: null | string
  // Added fields produced by path folding:
  pathLabel?: null | string
  pathObject?: PathObject
  startDate: Date
  status: "finished" | "ongoing" | "upcoming"
  studentsCount: number
  updatedAt: Date
}

interface Event {
  attendees: Array<EventAttendee>
  cohort: Cohort
  conferenceURL: string
  createdAt: Date
  endDate: Date
  eventId: string
  followUpSession?: FollowUpSession
  startDate: Date
  status: "canceled" | "ongoing" | "pending"
  title: string
  updatedAt: Date
}

interface EventAttendee {
  attendee?: User
  createdAt: Date
  event: string
  role: "instructor" | "student"
  updatedAt: Date
}

interface FollowUpSession {
  cohort: string
  createdAt: Date
  endDate: Date
  event: string
  followUpSessionId: string
  material?: Material
  startDate: Date
  status: "canceled" | "done" | "pending"
  title: string
  updatedAt: Date
}

interface PathObject {
  category?: string
  coverURL?: string
  createdAt?: Date
  defaultLanguage: string
  description: Array<TextContent>
  label: Array<TextContent>
  metaTags?: Array<Array<TextContent>>
  pathId: string
  quizzesCount?: number
  rewardsCount?: number
  skillsCount?: number
  slug?: string
  superSkillsCount?: number
  updatedAt?: Date
}
