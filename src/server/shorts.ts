import { createServerFn } from '@tanstack/react-start'
import { env } from 'cloudflare:workers'
import type { ShortItem } from '~/data/shorts'

const SHORTS_KEY = 'shorts:list'

export const getShorts = createServerFn({ method: 'GET' }).handler(
	async (): Promise<ShortItem[]> => {
		const data = await env.SHORTS_KV.get<ShortItem[]>(SHORTS_KEY, {
			type: 'json',
			cacheTtl: 3600
		})

		return Array.isArray(data) ? data : []
	}
)
