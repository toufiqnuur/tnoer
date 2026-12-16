import { Suspense, use, useState } from 'react'
import { ClientOnly } from '@tanstack/react-router'
import { getShorts } from '~/server/shorts'
import type { ShortItem } from '../lib/shorts'
import { getShortsEmbedUrl, getShortsThumbnailUrl } from '../lib/shorts'

const STALE_TIME = 5 * 60 * 1000
let cache: { promise: Promise<ShortItem[]>; at: number } | undefined

function getShortsPromise(): Promise<ShortItem[]> {
	if (!cache || Date.now() - cache.at > STALE_TIME) {
		const promise = getShorts()
		cache = { promise, at: Date.now() }
		promise.catch(() => {
			if (cache?.promise === promise) cache = undefined
		})
	}
	return cache.promise
}

export default function ShortsSection() {
	return (
		<section className="container px-0 py-8 md:py-12" aria-labelledby="shorts-heading">
			<header className="px-4">
				<h2 id="shorts-heading" className="text-3xl font-bold md:text-4xl">
					Lab
				</h2>
				<p className="lg:text-lg font-medium text-zinc-400 mt-2">Experiments in short videos</p>
			</header>

			<ClientOnly fallback={<ShortsSkeleton />}>
				<Suspense fallback={<ShortsSkeleton />}>
					<ShortsList />
				</Suspense>
			</ClientOnly>
		</section>
	)
}

function ShortsList() {
	const shorts = use(getShortsPromise())

	return (
		<div className="flex gap-4 overflow-x-auto scrollbar-pill scroll-snap-x pt-8 px-4 pb-4 lg:grid-cols-4 md:gap-6 md:overflow-visible md:pb-0 md:scroll-snap-none">
			{shorts.map((short) => (
				<ShortCard key={short.id} short={short} />
			))}
		</div>
	)
}

function ShortsSkeleton() {
	return (
		<div
			aria-hidden
			className="flex gap-4 overflow-x-auto scrollbar-pill pt-8 px-4 pb-4 md:gap-6 md:overflow-visible md:pb-0"
		>
			{Array.from({ length: 4 }, (_, index) => (
				<div key={index} className="shrink-0 basis-[calc(50%-0.5rem)] md:flex-1 md:min-w-0">
					<div className="aspect-9/16 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800/60" />
				</div>
			))}
		</div>
	)
}

function ShortCard({ short }: { short: ShortItem }) {
	const [playing, setPlaying] = useState(false)

	return (
		<div className="short-card">
			<article className="short-card-inner">
				<div className="relative z-10 w-full shrink-0 aspect-9/16 bg-zinc-100 dark:bg-zinc-900 overflow-hidden rounded-xl">
					{playing ? (
						<iframe
							src={getShortsEmbedUrl(short.id, true)}
							title={short.title}
							className="absolute inset-0 w-full h-full border-0"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							referrerPolicy="strict-origin-when-cross-origin"
							allowFullScreen
						/>
					) : (
						<button
							type="button"
							onClick={() => setPlaying(true)}
							aria-label={`Play ${short.title}`}
							className="group/facade absolute inset-0 block h-full w-full cursor-pointer overflow-hidden"
						>
							<img
								src={getShortsThumbnailUrl(short.id)}
								alt=""
								loading="lazy"
								decoding="async"
								className="absolute top-1/2 left-1/2 h-full w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
							/>
							<span
								aria-hidden
								className="absolute inset-0 bg-zinc-950/0 transition-colors duration-300 group-hover/facade:bg-zinc-950/25"
							/>
							<span className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-black/10 backdrop-blur-md shadow-lg transition-[transform,background-color] duration-300 group-hover/facade:scale-105 group-hover/facade:bg-black/40">
								<span
									className="icon-[carbon--play-filled] block text-2xl text-white"
									aria-hidden
								/>
							</span>
						</button>
					)}
				</div>
			</article>
			<div className="mt-3 font-medium text-xs lg:text-sm select-none">{short.title}</div>
		</div>
	)
}
