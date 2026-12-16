import { useEffect, useRef, useState } from 'react'
import type { Certificate } from '~/data/certificates'
import { useTheme } from '~/hooks/use-theme'
import { getCertificateImageUrl } from '../lib/certificates'

type CertificateCanvasProps = {
	certificate: Certificate
	page?: number
	maxSize?: number
	className?: string
}

const CANVAS_BACKGROUND = {
	light: '#fafafa',
	dark: '#09090b'
} as const

export default function CertificateCanvas({
	certificate,
	page = 0,
	maxSize = 640,
	className
}: CertificateCanvasProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null)
	const { theme } = useTheme()
	const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

	useEffect(() => {
		const canvas = canvasRef.current
		if (!canvas) return

		let cancelled = false
		setStatus('loading')

		const draw = () => {
			const longestSide = Math.max(img.naturalWidth, img.naturalHeight)
			if (!longestSide) return
			const scale = Math.min(1, maxSize / longestSide)
			const width = Math.max(1, Math.round(img.naturalWidth * scale))
			const height = Math.max(1, Math.round(img.naturalHeight * scale))

			canvas.width = width
			canvas.height = height
			const ctx = canvas.getContext('2d')
			if (!ctx) return
			ctx.fillStyle = theme === 'dark' ? CANVAS_BACKGROUND.dark : CANVAS_BACKGROUND.light
			ctx.fillRect(0, 0, width, height)
			ctx.drawImage(img, 0, 0, width, height)
			setStatus('ready')
		}

		const img = new Image()
		img.decoding = 'async'
		img.onload = () => {
			if (!cancelled) draw()
		}
		img.onerror = () => {
			if (!cancelled) setStatus('error')
		}
		img.src = getCertificateImageUrl(certificate.id, page)

		return () => {
			cancelled = true
		}
	}, [certificate.id, page, theme, maxSize])

	return (
		<div
			className={`relative h-full w-full select-none ${className ?? ''}`}
			onContextMenu={(event) => event.preventDefault()}
		>
			<canvas
				ref={canvasRef}
				role="img"
				aria-label={certificate.name}
				className="absolute inset-0 h-full w-full object-contain"
			/>

			{status === 'loading' && (
				<div className="absolute inset-0 grid place-items-center bg-zinc-50 dark:bg-zinc-950">
					<span
						className="icon-[svg-spinners--ring-resize] block text-2xl text-zinc-300 dark:text-zinc-600"
						aria-hidden
					/>
				</div>
			)}

			{status === 'error' && (
				<div className="absolute inset-0 grid place-items-center bg-zinc-50 dark:bg-zinc-950">
					<div className="flex flex-col items-center gap-1 p-4 text-center">
						<span
							className="icon-[carbon--image] block text-2xl text-zinc-300 dark:text-zinc-600"
							aria-hidden
						/>
						<p className="text-xs font-medium text-zinc-400">Certificate unavailable</p>
					</div>
				</div>
			)}
		</div>
	)
}
