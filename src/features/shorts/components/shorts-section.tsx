import type { ShortItem } from '~/features/shorts/lib/shorts'
import { getShortsEmbedUrl } from '~/features/shorts/lib/shorts'

interface ShortsSectionProps {
	shorts: ShortItem[]
}

export default function ShortsSection({ shorts }: ShortsSectionProps) {
	return (
		<section className="container px-0 py-8 md:py-12" aria-labelledby="shorts-heading">
			<header className="px-4">
				<h2 id="shorts-heading" className="text-3xl font-bold md:text-4xl">
					Lab
				</h2>
				<p className="lg:text-lg font-medium text-zinc-400 mt-2">Experiments in short videos</p>
			</header>

			<div className="flex gap-4 overflow-x-auto scrollbar-pill scroll-snap-x pt-8 px-4 pb-4 lg:grid-cols-4 md:gap-6 md:overflow-visible md:pb-0 md:scroll-snap-none">
				{shorts.map((short) => (
					<ShortCard key={short.id} short={short} />
				))}
			</div>
		</section>
	)
}

function ShortCard({ short }: { short: ShortItem }) {
	return (
		<div
			className={[
				'group relative flex flex-col rounded-2xl p-[1.5px] transition-all duration-500 scroll-snap-start md:flex-1 md:min-w-0 shrink-0 basis-[calc(50%-0.5rem)]',
				'before:pointer-events-none before:absolute before:-inset-1 before:rounded-2xl before:opacity-0 before:transition-opacity before:duration-500',
				'before:bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.85),rgba(59,130,246,0.25)_45%,transparent_75%)]',
				'before:blur-xs md:before:blur-xl',
				'hover:before:opacity-100',
				'after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:opacity-0 after:transition-opacity after:duration-500',
				'after:bg-[radial-gradient(circle_at_top_right,#ffffff_0%,#3b82f6_22%,rgba(59,130,246,0.15)_55%,transparent_80%)]',
				'hover:after:opacity-100'
			].join(' ')}
		>
			<article
				className={[
					'relative z-10 flex h-fit flex-col overflow-hidden rounded-[calc(1rem-1.5px)] border-2 border-white/10 bg-[#0a0c10] transition-colors duration-500 group-hover:border-transparent',
					'before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-500',
					'before:bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_50%)]',
					'group-hover:before:opacity-100'
				].join(' ')}
			>
				<div className="relative z-10 w-full shrink-0 aspect-9/16 bg-zinc-100 dark:bg-zinc-900 overflow-hidden rounded-xl">
					<iframe
						src={getShortsEmbedUrl(short.id)}
						title={short.title}
						className="absolute inset-0 w-full h-full border-0"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
						referrerPolicy="strict-origin-when-cross-origin"
						allowFullScreen
						loading="lazy"
					/>
				</div>
			</article>
			<div className="mt-3 font-medium text-xs lg:text-sm select-none">{short.title}</div>
		</div>
	)
}
