import { useEffect, useRef, useState } from 'react'
import type { Certificate } from '~/data/certificates'
import CertificateCanvas from './certificate-canvas'
import CertificateDialog from './certificate-dialog'

type CertificateCarouselProps = {
	certificates: readonly Certificate[]
	className?: string
}

const EDGE_FADE = 48

function edgeFadeMask(left: boolean, right: boolean): string | undefined {
	if (!left && !right) return undefined
	const stops: string[] = []
	if (left) stops.push('transparent 0px', `black ${EDGE_FADE}px`)
	else stops.push('black 0px')
	if (right) stops.push(`black calc(100% - ${EDGE_FADE}px)`, 'transparent 100%')
	else stops.push('black 100%')
	return `linear-gradient(to right, ${stops.join(', ')})`
}

export default function CertificateCarousel({ certificates, className }: CertificateCarouselProps) {
	const scrollerRef = useRef<HTMLDivElement>(null)
	const [scrollEdges, setScrollEdges] = useState({ left: false, right: false })
	const [selected, setSelected] = useState<Certificate | null>(null)

	useEffect(() => {
		const scroller = scrollerRef.current
		if (!scroller) return

		const update = () => {
			const maxScroll = scroller.scrollWidth - scroller.clientWidth
			setScrollEdges((prev) => {
				const next = {
					left: scroller.scrollLeft > 1,
					right: scroller.scrollLeft < maxScroll - 1
				}
				return prev.left === next.left && prev.right === next.right ? prev : next
			})
		}

		update()
		scroller.addEventListener('scroll', update, { passive: true })
		const observer = new ResizeObserver(update)
		observer.observe(scroller)
		if (scroller.firstElementChild) observer.observe(scroller.firstElementChild)

		return () => {
			scroller.removeEventListener('scroll', update)
			observer.disconnect()
		}
	}, [])

	const maskImage = edgeFadeMask(scrollEdges.left, scrollEdges.right)

	return (
		<div className={className}>
			<div
				ref={scrollerRef}
				role="region"
				aria-label="Certificates carousel, scroll horizontally to see more"
				tabIndex={0}
				className="-mx-4 scrollbar-pill overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pt-4 pb-5"
				style={maskImage ? { maskImage, WebkitMaskImage: maskImage } : undefined}
			>
				<div className="flex w-max pr-2 pl-11 min-[600px]:pl-12">
					{certificates.map((certificate) => (
						<button
							key={certificate.id}
							type="button"
							onClick={() => setSelected(certificate)}
							title={certificate.name}
							className="carousel-card"
						>
							<div className="relative h-[186px] w-full min-[600px]:h-[194px] overflow-hidden rounded-[15px] bg-zinc-50 dark:bg-zinc-950">
								<CertificateCanvas certificate={certificate} maxSize={640} />
								{certificate.files.length > 1 && (
									<div className="pointer-events-none absolute top-2 left-2 flex items-center gap-1 rounded-lg bg-zinc-900/75 px-2 py-1 text-[0.65rem] font-medium text-white backdrop-blur-sm dark:bg-white/15">
										<span className="icon-[carbon--layers] text-sm" aria-hidden />
										{certificate.files.length}
									</div>
								)}
							</div>

							<div className="flex min-h-0 flex-1 flex-col px-1 pt-3 pb-1">
								<p className="truncate text-base font-bold tracking-tight">{certificate.name}</p>
								<p className="mt-0.5 truncate text-sm font-medium text-zinc-400">
									{certificate.issuer} · {certificate.year}
								</p>
							</div>
						</button>
					))}
				</div>
			</div>

			<CertificateDialog certificate={selected} onClose={() => setSelected(null)} />
		</div>
	)
}
