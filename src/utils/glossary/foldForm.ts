export const foldForm = (form: string): string => form.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim()
