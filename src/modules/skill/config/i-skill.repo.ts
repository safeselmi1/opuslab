import { Skill } from "./skill.domain"

export type GetSkillByIdArgs = {
  language?: string
  skillId: string
}

export interface ISkillRepo {
  getById(args: GetSkillByIdArgs): Promise<null | Skill>
  save(args: Skill): Promise<void>
}
