export { type ShortItem } from '~/data/shorts'

export function getShortsEmbedUrl(youtubeId: string, autoplay = false): string {
	const params = new URLSearchParams({
		rel: '0',
		modestbranding: '1',
		...(autoplay ? { autoplay: '1' } : {})
	})
	return `https://www.youtube.com/embed/${youtubeId}?${params.toString()}`
}

export function getShortsThumbnailUrl(youtubeId: string): string {
	return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
}
