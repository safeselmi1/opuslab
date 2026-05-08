export interface Checkpoint {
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

export interface Cohort {
  cohortId: string
  createdAt: Date
  endDate?: Date
  instructorsCount: number
  name: string
  /** raw ObjectId string */
  path: string
  pathDescription?: null | string
  pathLabel?: null | string
  pathObject?: Path
  startDate: Date
  status: "finished" | "ongoing" | "upcoming"
  studentsCount: number
  updatedAt: Date
}

export interface Event {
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

export interface EventAttendee {
  attendee: User
  createdAt: Date
  event: string
  role: "instructor" | "student"
  updatedAt: Date
}

export interface FollowUpSession {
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

export interface IListCohortEventsUseCase {
  execute(args: ListCohortEventsArgs): Promise<ListCohortEventsResult>
}

export type ListCohortEventsArgs = {
  cohort: string
  instructorId: string
  preferredLanguage?: string
}

export type ListCohortEventsResult = Array<Event>

export interface Material {
  cohort: string
  createdAt: Date
  deadline: Date
  followUpSession: string
  material?: Checkpoint
  updatedAt: Date
}

export interface Path {
  category: string
  coverURL?: string
  createdAt: Date
  defaultLanguage: string
  description: Array<TextContent>
  label: Array<TextContent>
  metaTags: Array<Array<TextContent>>
  pathId: string
  quizzesCount: number
  rewardsCount: number
  skillsCount: number
  slug: string
  superSkillsCount: number
  updatedAt: Date
}

export interface TextContent {
  content: string
  language: string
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
