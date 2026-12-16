import { useEffect, useRef, useState } from 'react'
import type { Certificate } from '~/data/certificates'
import CertificateCanvas from './certificate-canvas'

type CertificateDialogProps = {
	certificate: Certificate | null
	onClose: () => void
}

export default function CertificateDialog({ certificate, onClose }: CertificateDialogProps) {
	const dialogRef = useRef<HTMLDialogElement>(null)
	const [page, setPage] = useState(0)

	const pageCount = certificate?.files.length ?? 0
	const hasCarousel = pageCount > 1

	const go = (delta: number) => {
		setPage((current) => (current + delta + pageCount) % pageCount)
	}

	useEffect(() => {
		setPage(0)
	}, [certificate?.id])

	useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog) return
		if (certificate && !dialog.open) dialog.showModal()
		else if (!certificate && dialog.open) dialog.close()
	}, [certificate])

	return (
		<dialog
			ref={dialogRef}
			onClose={onClose}
			onKeyDown={(event) => {
				if (!hasCarousel) return
				if (event.key === 'ArrowRight') go(1)
				if (event.key === 'ArrowLeft') go(-1)
			}}
			onClick={(event) => {
				if (event.target === dialogRef.current) dialogRef.current?.close()
			}}
			className="m-auto w-[min(92vw,64rem)] rounded-3xl bg-white p-4 shadow-2xl backdrop:bg-zinc-950/60 md:p-6 dark:bg-zinc-900 open:flex open:flex-col"
		>
			{certificate && (
				<figure className="flex flex-col gap-4">
					<div className="relative mx-auto aspect-4/3 max-h-[70vh] w-full overflow-hidden rounded-2xl border-2 border-zinc-100 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
						<CertificateCanvas certificate={certificate} page={page} maxSize={1600} />

						{hasCarousel && (
							<>
								<button
									type="button"
									onClick={() => go(-1)}
									aria-label="Previous page"
									className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer rounded-full bg-white/85 p-2 text-zinc-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white dark:bg-zinc-900/85 dark:text-zinc-200 dark:hover:bg-zinc-900"
								>
									<span className="icon-[carbon--chevron-left] block text-xl" aria-hidden />
								</button>
								<button
									type="button"
									onClick={() => go(1)}
									aria-label="Next page"
									className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full bg-white/85 p-2 text-zinc-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white dark:bg-zinc-900/85 dark:text-zinc-200 dark:hover:bg-zinc-900"
								>
									<span className="icon-[carbon--chevron-right] block text-xl" aria-hidden />
								</button>
								<div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-zinc-900/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm dark:bg-black/48">
									{page + 1} / {pageCount}
								</div>
							</>
						)}
					</div>

					<figcaption className="flex items-start justify-between gap-4">
						<div className="min-w-0">
							<p className="truncate text-lg font-semibold text-gray-900 dark:text-gray-100">
								{certificate.name}
							</p>
							<p className="mt-0.5 text-sm font-medium text-zinc-400">
								{certificate.type} · {certificate.issuer} · {certificate.year}
							</p>
						</div>
						<button
							type="button"
							onClick={() => dialogRef.current?.close()}
							aria-label="Close preview"
							className="shrink-0 cursor-pointer rounded-xl border-r border-b border-blue-200 bg-linear-to-tl from-blue-50 to-white p-2 text-blue-500 shadow-md dark:border-zinc-700 dark:from-zinc-900 dark:to-zinc-800 dark:text-blue-400"
						>
							<span className="icon-[carbon--close] block text-xl" aria-hidden />
						</button>
					</figcaption>
				</figure>
			)}
		</dialog>
	)
}
