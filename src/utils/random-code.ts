// TODO: fix this - random number can be predicted: instead use the generate-timestamp-code.ts
export const generateRandomCode = (length: number) =>
  Number.parseInt(
    Array(length)
      .fill(0)
      .map((_: number) => Math.floor(Math.random() * 10).toString())
      .join(""),
  )
