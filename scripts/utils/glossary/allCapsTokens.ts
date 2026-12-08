export const allCapsTokens = (text: string): string[] => text.match(/(?<![\p{L}\p{N}_])[A-Z]{2,6}(?![\p{L}\p{N}_])/gu) ?? []
