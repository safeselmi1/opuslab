import { Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"
import { Challenge } from "src/modules/challenge/config/challenge.domain"

import { TextContent, textContentProp } from "../utils/text-content-prop"
import { Checkpoint } from "./checkpoint"
import { ChoiceQuestion } from "./choice-question"
import { Path } from "./path"
import { Quiz } from "./quiz"
import { Skill } from "./skill"
import { SuperSkill } from "./super-skill"
import { User } from "./user"

export type ActivityDocument = HydratedDocument<Activity>

@Schema({
  collection: "logs",
  discriminatorKey: "activity",
})
export class Activity {
  @Prop({
    required: true,
    type: String,
  })
  activity: string

  @Prop({
    ref: "users",
    required: true,
    type: Types.ObjectId,
  })
  actor: User

  @Prop(textContentProp)
  statement: Array<TextContent>

  @Prop({ required: true, type: Date })
  timestamp: Date
}

export const ActivitySchema = SchemaFactory.createForClass(Activity)
export const ActivityModel = mongoose.model("activities", ActivitySchema)

@Schema()
export class LoginActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      userAgent: {
        required: true,
        type: String,
      },
    }),
  })
  context: { userAgent: string }

  statement: Array<TextContent>
  timestamp: Date
}

export const LoginActivitySchema = SchemaFactory.createForClass(LoginActivity)

@Schema()
export class ChangeVisibilityActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      initiatedAt: { required: true, type: Date },
      pathname: { required: true, type: String },
      userAgent: { required: true, type: String },
      visibilityState: { required: true, type: String },
    }),
  })
  context: {
    initiatedAt: Date
    pathname: string
    userAgent: string
    visibilityState: string
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const ChangeVisibilityActivitySchema = SchemaFactory.createForClass(
  ChangeVisibilityActivity,
)

@Schema()
export class IdleActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      idleDuration: { required: true, type: Number },
      initiatedAt: { required: true, type: Date },
      pathname: { required: true, type: String },
      userAgent: { required: true, type: String },
    }),
  })
  context: {
    idleDuration: number
    initiatedAt: Date
    pathname: string
    userAgent: string
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const IdleActivitySchema = SchemaFactory.createForClass(IdleActivity)

@Schema()
export class LoadPageActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      initiatedAt: { required: true, type: Date },
      pathname: { required: true, type: String },
      userAgent: { required: true, type: String },
    }),
  })
  context: {
    initiatedAt: Date
    pathname: string
    userAgent: string
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const LoadPageActivitySchema =
  SchemaFactory.createForClass(LoadPageActivity)

@Schema()
export class UnloadPageActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      initiatedAt: { required: true, type: Date },
      pathname: { required: true, type: String },
      userAgent: { required: true, type: String },
    }),
  })
  context: {
    initiatedAt: Date
    pathname: string
    userAgent: string
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const UnloadPageActivitySchema =
  SchemaFactory.createForClass(UnloadPageActivity)

@Schema()
export class CompleteQuizActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      completedAt: { required: true, type: Date },
      completedSubQuizzesCount: { required: true, type: Number },
      correctQuestionsCount: { required: true, type: Number },
      difficulty: { required: true, type: Number },
      metaTags: [{ required: false, type: String }],
      passedTime: { required: true, type: Number },
      path: { ref: "paths", required: true, type: Types.ObjectId },
      perfectScore: { required: true, type: Number },
      questionsCount: { required: true, type: Number },
      quiz: { ref: "quizzes", required: true, type: Types.ObjectId },
      rewardScore: { required: true, type: Number },
      skippedQuestionsCount: { required: true, type: Number },
      totalTime: { required: true, type: Number },
      wrongQuestionsCount: { required: true, type: Number },
    }),
  })
  context: {
    completedAt: Date
    completedSubQuizzesCount: number
    correctQuestionsCount: number
    difficulty: number
    metaTags: Array<string>
    passedTime: number
    path: Path
    perfectScore: number
    questionsCount: number
    quiz: Quiz
    rewardScore: number
    skippedQuestionsCount: number
    totalTime: number
    wrongQuestionsCount: number
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const CompleteQuizActivitySchema =
  SchemaFactory.createForClass(CompleteQuizActivity)

@Schema()
export class CompleteSkillActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      completedAt: { required: true, type: Date },
      difficulty: { required: true, type: Number },
      metaTags: [{ required: false, type: String }],
      passedTime: { required: true, type: Number },
      path: { ref: "paths", required: true, type: Types.ObjectId },
      perfectScore: { required: true, type: Number },
      rewardScore: { required: true, type: Number },
      skill: { ref: "skills", required: true, type: Types.ObjectId },
    }),
  })
  context: {
    completedAt: Date
    difficulty: number
    metaTags: Array<string>
    passedTime: number
    path: Path
    perfectScore: number
    rewardScore: number
    skill: Skill
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const CompleteSkillActivitySchema = SchemaFactory.createForClass(
  CompleteSkillActivity,
)

@Schema()
export class CompleteSuperSkillActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      completedAt: { required: true, type: Date },
      difficulty: { required: true, type: Number },
      metaTags: [{ required: false, type: String }],
      passedTime: { required: true, type: Number },
      path: { ref: "paths", required: true, type: Types.ObjectId },
      perfectScore: { required: true, type: Number },
      rewardScore: { required: true, type: Number },
      superSkill: { ref: "superSkills", required: true, type: Types.ObjectId },
    }),
  })
  context: {
    completedAt: Date
    difficulty: number
    metaTags: Array<string>
    passedTime: number
    path: Path
    perfectScore: number
    rewardScore: number
    superSkill: SuperSkill
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const CompleteSuperSkillActivitySchema = SchemaFactory.createForClass(
  CompleteSuperSkillActivity,
)

@Schema()
export class RateChallengeActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      challenge: { ref: "challenges", required: true, type: Types.ObjectId },
      difficulty: { required: true, type: Number },
      metaTags: [{ required: false, type: String }],
      perfectScore: { required: true, type: Number },
      ratedAt: { required: true, type: Date },
      rewardScore: { required: true, type: Number },
    }),
  })
  context: {
    challenge: Challenge
    difficulty: number
    metaTags: Array<string>
    perfectScore: number
    ratedAt: Date
    rewardScore: number
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const RateChallengeActivitySchema = SchemaFactory.createForClass(
  RateChallengeActivity,
)

@Schema()
export class RateCheckpointActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      checkpoint: { ref: "checkpoints", required: true, type: Types.ObjectId },
      difficulty: { required: true, type: Number },
      metaTags: [{ required: false, type: String }],
      path: { ref: "paths", required: true, type: Types.ObjectId },
      perfectScore: { required: true, type: Number },
      ratedAt: { required: true, type: Date },
      rewardScore: { required: true, type: Number },
      survey: { of: Number, required: true, type: Map },
    }),
  })
  context: {
    checkpoint: Checkpoint
    difficulty: number
    metaTags: Array<string>
    path: Path
    perfectScore: number
    ratedAt: Date
    rewardScore: number
    survey: Record<string, number>
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const RateCheckpointActivitySchema = SchemaFactory.createForClass(
  RateCheckpointActivity,
)

@Schema()
export class StartChallengeActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      challenge: { ref: "challenges", required: true, type: Types.ObjectId },
      startedAt: { required: true, type: Date },
    }),
  })
  context: {
    challenge: Challenge
    startedAt: Date
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const StartChallengeActivitySchema = SchemaFactory.createForClass(
  StartChallengeActivity,
)

@Schema()
export class StartCheckpointActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      checkpoint: { ref: "checkpoints", required: true, type: Types.ObjectId },
      path: { ref: "paths", required: true, type: Types.ObjectId },
      startedAt: { required: true, type: Date },
    }),
  })
  context: {
    checkpoint: Checkpoint
    path: Path
    startedAt: Date
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const StartCheckpointActivitySchema = SchemaFactory.createForClass(
  StartCheckpointActivity,
)

@Schema()
export class StartPathActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      path: { ref: "paths", required: true, type: Types.ObjectId },
      startedAt: { required: true, type: Date },
    }),
  })
  context: {
    path: Path
    startedAt: Date
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const StartPathActivitySchema =
  SchemaFactory.createForClass(StartPathActivity)

@Schema()
export class StartQuizActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      path: { ref: "paths", required: true, type: Types.ObjectId },
      quiz: { ref: "quizzes", required: true, type: Types.ObjectId },
      startedAt: { required: true, type: Date },
    }),
  })
  context: {
    path: Path
    quiz: Quiz
    startedAt: Date
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const StartQuizActivitySchema =
  SchemaFactory.createForClass(StartQuizActivity)

@Schema()
export class StartSkillActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      path: { ref: "paths", required: true, type: Types.ObjectId },
      skill: { ref: "skills", required: true, type: Types.ObjectId },
      startedAt: { required: true, type: Date },
    }),
  })
  context: {
    path: Path
    skill: Skill
    startedAt: Date
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const StartSkillActivitySchema =
  SchemaFactory.createForClass(StartSkillActivity)

@Schema()
export class StartSuperSkillActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      path: { ref: "paths", required: true, type: Types.ObjectId },
      startedAt: { required: true, type: Date },
      superSkill: { ref: "superSkills", required: true, type: Types.ObjectId },
    }),
  })
  context: {
    path: Path
    startedAt: Date
    superSkill: SuperSkill
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const StartSuperSkillActivitySchema = SchemaFactory.createForClass(
  StartSuperSkillActivity,
)

@Schema()
export class TakeQuestionHintActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      difficulty: { required: true, type: Number },
      metaTags: [{ required: true, type: String }],
      path: { ref: "paths", required: true, type: Types.ObjectId },
      question: {
        refPath: "questionType",
        required: true,
        type: Types.ObjectId,
      },
      questionType: {
        enum: ["choiceQuestions"],
        required: true,
        type: String,
      },
      quiz: { ref: "quizzes", required: true, type: String },
      requestedAt: { required: true, type: Date },
      revealedHintIndex: { required: true, type: Number },
    }),
  })
  context: {
    difficulty: number
    metaTags: Array<string>
    path: Path
    question: ChoiceQuestion
    questionType: string
    quiz: Quiz
    requestedAt: Date
    revealedHintIndex: number
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const TakeQuestionHintActivitySchema = SchemaFactory.createForClass(
  TakeQuestionHintActivity,
)

@Schema()
export class UploadChallengeActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      challenge: {
        ref: "challenges",
        required: true,
        type: Types.ObjectId,
      },
      passedTime: { required: true, type: Number },
      submittedAt: { required: true, type: Date },
    }),
  })
  context: {
    challenge: Challenge
    passedTime: number
    submittedAt: Date
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const UploadChallengeActivitySchema = SchemaFactory.createForClass(
  UploadChallengeActivity,
)

@Schema()
export class UploadCheckpointActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      checkpoint: {
        ref: "checkpoints",
        required: true,
        type: Types.ObjectId,
      },
      passedTime: { required: true, type: Number },
      path: {
        ref: "paths",
        required: true,
        type: Types.ObjectId,
      },
      submittedAt: { required: true, type: Date },
    }),
  })
  context: {
    checkpoint: Checkpoint
    passedTime: number
    path: Path
    submittedAt: Date
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const UploadCheckpointActivitySchema = SchemaFactory.createForClass(
  UploadCheckpointActivity,
)

@Schema()
// TODO: validate this
export class ValidateQuestionActivity {
  activity: string
  actor: User

  @Prop({
    required: true,
    type: raw({
      correctOptions: [{ required: true, type: Number }],
      difficulty: { required: true, type: Number },
      estimatedTime: { required: true, type: Number },
      metaTags: [{ required: true, type: String }],
      passedTime: { required: true, type: Number },
      path: { ref: "paths", required: true, type: Types.ObjectId },
      perfectScore: { required: true, type: Number },
      question: {
        refPath: "questionType",
        required: true,
        type: Types.ObjectId,
      },
      questionType: {
        enum: ["choiceQuestions"],
        required: true,
        type: String,
      },
      quiz: { ref: "quizzes", required: true, type: String },
      status: { required: true, type: String },
      studentAnswer: [{ required: true, type: Number }],
      totalHints: { required: true, type: Number },
      validatedAt: { required: true, type: Date },
    }),
  })
  context: {
    correctOptions: Array<number>
    difficulty: number
    estimatedTime: number
    metaTags: Array<string>
    passedTime: number
    path: Path
    perfectScore: number
    question: ChoiceQuestion
    questionType: string
    quiz: Quiz
    status: string
    studentAnswer: Array<number>
    totalHints: number
    validatedAt: Date
  }

  statement: Array<TextContent>
  timestamp: Date
}

export const ValidateQuestionActivitySchema = SchemaFactory.createForClass(
  ValidateQuestionActivity,
)
