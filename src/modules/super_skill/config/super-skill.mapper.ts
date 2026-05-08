import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { SuperSkill } from "./super-skill.domain"
import { SuperSkillDTO } from "./super-skill.dto"

@Injectable()
export class SuperSkillMapper implements IMapper<SuperSkill, SuperSkillDTO> {
  toDomain(raw: any): SuperSkill {
    return new SuperSkill(
      raw._id.toString(),
      raw.slug,
      raw.label.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.description.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.contentFileURL.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.metaTags.map((metaTag: Array<any>) =>
        metaTag.map((translation) => ({
          content: translation.content,
          language: translation.language,
        })),
      ),
      raw.defaultLanguage,
      raw.difficulty,
      raw.score,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: SuperSkill): SuperSkillDTO {
    return new SuperSkillDTO(
      domain.superSkillId,
      domain.slug,
      domain.label,
      domain.description,
      domain.contentFileURL,
      domain.metaTags,
      domain.defaultLanguage,
      domain.difficulty,
      domain.score,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: SuperSkill) {
    return {
      _id: new Types.ObjectId(domain.superSkillId),
      contentFileURL: domain.contentFileURL.map((contentFileURL) => ({
        content: contentFileURL.content,
        language: contentFileURL.language,
      })),
      createdAt: domain.createdAt,
      defaultLanguage: domain.defaultLanguage,
      deletedAt: domain.deletedAt,
      description: domain.description.map((description) => ({
        content: description.content,
        language: description.language,
      })),
      difficulty: domain.difficulty,
      label: domain.label.map((label) => ({
        content: label.content,
        language: label.language,
      })),
      metaTags: domain.metaTags.map((metaTag) =>
        metaTag.map((translation) => ({
          content: translation.content,
          language: translation.language,
        })),
      ),
      score: domain.score,
      slug: domain.slug,
      updatedAt: domain.updatedAt,
    }
  }
}
