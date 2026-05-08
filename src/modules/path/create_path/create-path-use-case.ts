import { Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { IPathRepo } from "../config/i-path.repo"
import {
  CreatePathArgs,
  CreatePathResult,
  ICreatePathUseCase,
} from "./i-create-path-use-case"

@Injectable()
export class CreatePathUseCase implements ICreatePathUseCase {
  constructor(
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: CreatePathArgs): Promise<CreatePathResult> {
    const createdAt = new Date()
    const pathId = generateId()

    await this.pathRepo.save({
      category: args.category,
      checkpointsCount: 0,
      coverURL: args.coverURL,
      createdAt,
      defaultLanguage: args.defaultLanguage,
      description: [
        { content: args.description, language: args.defaultLanguage },
      ],
      itemsCount: 0,
      label: [{ content: args.label, language: args.defaultLanguage }],
      metaTags: args.metaTags.map((metaTag) => [
        { content: metaTag, language: args.defaultLanguage },
      ]),
      pathId,
      quizzesCount: 0,
      skillsCount: 0,
      slug: args.slug,
      superSkillsCount: 0,
      updatedAt: createdAt,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.path_created"),
      payload: { pathId },
    })
  }
}
