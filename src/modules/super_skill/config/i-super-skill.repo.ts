import { SuperSkill } from "./super-skill.domain"

export type GetSuperSkillByIdArgs = {
  language?: string
  superSkillId: string
}

export interface ISuperSkillRepo {
  getById(args: GetSuperSkillByIdArgs): Promise<null | SuperSkill>
  save(args: SuperSkill): Promise<void>
}
