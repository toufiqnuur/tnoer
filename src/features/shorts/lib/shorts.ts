export { type ShortItem } from '~/data/shorts'

export function getShortsEmbedUrl(youtubeId: string): string {
	return `https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`
}
