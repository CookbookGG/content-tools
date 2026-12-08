import type { ContentError, ParsedPost } from '../../model.js'
import { isAfterTomorrow, isRealCalendarDate } from '../../utils/dates/index.js'
import { metaString } from '../../utils/posts/index.js'
import type { Rule } from '../types.js'

const problemsOf = (post: ParsedPost, date: string, now: number): string[] => [
  ...(isRealCalendarDate(date) ? [] : [`date "${date}" is not a real calendar date`]),
  ...(isAfterTomorrow(date, now) ? [`date "${date}" is in the future`] : []),
  ...(date.slice(0, 10) === post.day ? [] : [`filename day ${post.day} does not match date "${date}"`])
]

const toErrors = (now: number) => (post: ParsedPost): ContentError[] => {
  const date = metaString(post, 'date')
  return date === undefined
    ? []
    : problemsOf(post, date, now).map((message) => ({ path: post.path, rule: 'post-date', message }))
}

export const postDateRule: Rule = (repo) => repo.posts.flatMap(toErrors(Date.now()))
