const endsInLetter = /\p{L}$/u

const takesEs = /(?:s|x|z|ch|sh)$/i

const pluralSuffix = (form: string): string => (takesEs.test(form) ? 'es' : 's')

export const pluralsOf = (form: string): string[] => (endsInLetter.test(form) ? [`${form}${pluralSuffix(form)}`] : [])
