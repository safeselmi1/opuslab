import { Types } from "mongoose"

import { ChallengeModel } from "../models/challenge"

export async function seedChallenges() {
  await ChallengeModel.create([
    {
      _id: new Types.ObjectId("5b5e3c621c7d450ad7c7c8f8"),
      category: "coding",
      contentFileURL: [
        {
          content:
            "https://elearningstore.blob.core.windows.net/e-learning-blob/challenge_javascript_drawing_jubday.md",
          language: "en",
        },
      ],
      coverURL:
        "https://elearningstore.blob.core.windows.net/e-learning-blob/javascript-drawing-challenge.png",
      defaultLanguage: "en",
      description: [
        {
          content:
            "By working on this project, you can learn how to use and implement JavaScripts drawing capabilities. This skill will come in handy for enhancing the appeal of static pages by adding graphical elements to them.",
          language: "en",
        },
      ],
      label: [{ content: "JavaScript drawing", language: "en" }],
      metaTags: [[{ content: "canvas", language: "en" }]],
      slug: "Challenge_1_Drawing_canvas",
    },
    {
      _id: new Types.ObjectId("5b5e3c621c7d450ad7c7c8f9"),
      category: "coding",
      contentFileURL: [
        {
          content:
            "https://elearningstore.blob.core.windows.net/e-learning-blob/challenge_search_engine_z91qen.md",
          language: "en",
        },
      ],
      coverURL:
        "https://elearningstore.blob.core.windows.net/e-learning-blob/search-engine-result-page-challenge.png",
      defaultLanguage: "en",
      description: [
        {
          content:
            "This is a super interesting and exciting project! In this project, you have to create a search engine result page that resembles Googles SERPs.",
          language: "en",
        },
      ],
      label: [{ content: "Search engine result page", language: "en" }],
      metaTags: [[{ content: "API_search", language: "en" }]],
      slug: "Challenge_2_Search_engine",
    },
    {
      _id: new Types.ObjectId("5b5e3c621c7d450ad7c7c8fa"),
      category: "coding",
      contentFileURL: [
        {
          content:
            "https://elearningstore.blob.core.windows.net/e-learning-blob/challenge_note_log_gwvmpa.md",
          language: "en",
        },
      ],
      coverURL:
        "https://elearningstore.blob.core.windows.net/e-learning-blob/note-log-challenge.png",
      defaultLanguage: "en",
      description: [
        {
          content:
            "This is a great web app for tracking events and resolving messy calendar problems.",
          language: "en",
        },
      ],
      label: [{ content: "Note log", language: "en" }],
      metaTags: [[{ content: "logs", language: "en" }]],
      slug: "Challenge_1_Note_Log",
    },
  ])
}
