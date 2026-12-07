#!/usr/bin/env node
import { validate } from './commands/validate.js'

const usage = 'usage: content-tools validate <contentPath>'

const commands: Record<string, (args: string[]) => Promise<void>> = {
  validate: ([contentPath]) => (contentPath === undefined ? failWithUsage() : validate(contentPath))
}

const failWithUsage = async (): Promise<void> => {
  console.error(usage)
  process.exitCode = 2
}

const [command, ...args] = process.argv.slice(2)

await (commands[command ?? '']?.(args) ?? failWithUsage())
