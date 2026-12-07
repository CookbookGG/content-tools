export const reportSection = (title: string, lines: readonly string[]): string[] =>
  lines.length === 0 ? [`${title}: none`] : [`${title} (${lines.length}):`, ...lines.map((line) => `  ${line}`)]
