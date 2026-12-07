const IMGUR_URL = /^https?:\/\/(?:i\.|www\.|m\.)?imgur\.com\/([A-Za-z0-9]+)(?:\.([A-Za-z0-9]+))?\/?$/i
const IMGUR_PAGE_HOST = /^https?:\/\/(?:www\.|m\.)?imgur\.com\//i

const imgurExtension = (extension: string | undefined): string =>
  extension === undefined || extension.toLowerCase() === 'gifv' ? 'mp4' : extension

const toDirectImgur = (id: string, extension: string | undefined): string =>
  `https://i.imgur.com/${id}.${imgurExtension(extension)}`

export const normalizeMediaUrl = (url: string): string => {
  const match = IMGUR_URL.exec(url)
  return match ? toDirectImgur(match[1], match[2]) : url
}

export const isUnresolvedImgurPage = (url: string): boolean => IMGUR_PAGE_HOST.test(url)
