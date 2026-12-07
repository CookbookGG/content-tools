const SECONDS_HEX_LENGTH = 8

export const objectIdDate = (id: string): string =>
  new Date(parseInt(id.slice(0, SECONDS_HEX_LENGTH), 16) * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z')
