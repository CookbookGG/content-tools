import { stringify } from 'yaml'

export const stringifyYaml = (data: unknown): string => stringify(data, { lineWidth: 0 })
