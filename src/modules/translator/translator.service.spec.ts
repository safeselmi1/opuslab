import fs = require("fs")
import path = require("path")

const I18N_DIR = path.join(process.cwd(), "src/i18n")
const SOURCE_DIR = path.join(process.cwd(), "src")

const KEY_REGEX = /t\(["'`](common\.(errors|success)\.[^"'`)]+)["'`]/g

function findUsedKeys(): Set<string> {
  const files = readFilesRecursively(SOURCE_DIR, "use-case.ts")
  const keys = new Set<string>()

  for (const file of files) {
    try {
      const content = fs.readFileSync(file, "utf-8")
      let match
      while ((match = KEY_REGEX.exec(content))) {
        // console.log(`Found key in ${file}: ${match[1]}`);
        keys.add(match[1])
      }
    } catch (error) {
      // console.error(`Error reading file ${file}:`, error);
    }
  }
  // console.log("Used keys:", Array.from(keys));
  return keys
}

function getValueFromNestedKey(obj: any, key: string): any {
  const adjustedKey = key.replace(/^common\./, "")
  const result = adjustedKey.split(".").reduce((acc, part) => acc?.[part], obj)

  if (result !== undefined) {
    // console.log(`Found key ${key} as ${adjustedKey}:`, result);
  } else {
    console.log(`Key ${key} (adjusted to ${adjustedKey}) not found`)
  }

  return result
}

function readFilesRecursively(dir: string, extension: string): string[] {
  if (!fs.existsSync(dir)) {
    return []
  }

  const files: string[] = []

  try {
    for (const item of fs.readdirSync(dir)) {
      const fullPath = path.join(dir, item)
      const stat = fs.statSync(fullPath)
      if (stat.isDirectory()) {
        files.push(...readFilesRecursively(fullPath, extension))
      } else if (item.endsWith(extension)) {
        files.push(fullPath)
      }
    }
  } catch (error) {
    // console.error(`Error reading directory ${dir}:`, error);
  }

  return files
}

describe("Translation key usage", () => {
  const usedKeys = findUsedKeys()
  let translationFiles: string[] = []

  try {
    translationFiles = readFilesRecursively(I18N_DIR, ".json").filter((file) =>
      file.endsWith("common.json"),
    )
    // console.log("Translation files found (common.json only):", translationFiles);
  } catch (error) {
    console.error(`Error reading I18N_DIR (${I18N_DIR}):`, error)
  }

  if (translationFiles.length === 0) {
    it("should find common.json translation files", () => {
      throw new Error(
        `No common.json files found in ${I18N_DIR} or its subdirectories`,
      )
    })
  }

  if (usedKeys.size === 0) {
    it("should find translation keys", () => {
      throw new Error(
        `No translation keys found in use-case.ts files in ${SOURCE_DIR}`,
      )
    })
  }

  for (const file of translationFiles) {
    it(`should have all used keys defined in ${file}`, () => {
      let translation
      try {
        translation = JSON.parse(fs.readFileSync(file, "utf-8"))
      } catch (error) {
        throw new Error(`Failed to read or parse ${file}: ${error.message}`)
      }

      const missing: string[] = []

      for (const key of usedKeys) {
        if (getValueFromNestedKey(translation, key) === undefined) {
          missing.push(key)
        }
      }

      if (missing.length > 0) {
        // console.log(`Missing keys in ${file}:`, missing);
      }
      expect(missing).toEqual([])
    })
  }
})
