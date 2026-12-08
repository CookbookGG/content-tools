const rootLinkPattern = /\]\((\/(?!\/)[^)\s]*)/g

export const rootLinks = (md: string): string[] => [...md.matchAll(rootLinkPattern)].map((match) => match[1])
