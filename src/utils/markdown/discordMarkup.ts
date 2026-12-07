const DISCORD_MARKUP = /<@[!&]?\d+>|<#\d+>|<a?:\w+:\d+>/g

const hasMarkup = (line: string): boolean => new RegExp(DISCORD_MARKUP.source).test(line)

const stripLine = (line: string): string =>
  hasMarkup(line)
    ? line
        .replace(DISCORD_MARKUP, '')
        .replace(/(\S)[ \t]{2,}/g, '$1 ')
        .replace(/[ \t]+$/, '')
    : line

export const findDiscordMarkupLines = (md: string): number[] =>
  md.split('\n').flatMap((line, index) => (hasMarkup(line) ? [index + 1] : []))

export const stripDiscordMarkup = (md: string): string => md.split('\n').map(stripLine).join('\n')
