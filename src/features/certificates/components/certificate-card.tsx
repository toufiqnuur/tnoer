import type { Certificate } from '~/data/certificates'
import CertificateCanvas from './certificate-canvas'

type CertificateCardProps = {
	certificate: Certificate
	onOpen: (certificate: Certificate) => void
}

export default function CertificateCard({ certificate, onOpen }: CertificateCardProps) {
	return (
		<button
			type="button"
			onClick={() => onOpen(certificate)}
			title={certificate.name}
			className="group flex cursor-pointer flex-col rounded-2xl border-3 border-white bg-linear-to-tl from-blue-50 to-white p-2 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:from-zinc-900/75 dark:to-zinc-800/75"
		>
			<div className="relative aspect-4/3 overflow-hidden rounded-xl bg-zinc-50 dark:bg-zinc-950">
				<CertificateCanvas certificate={certificate} maxSize={640} />
				{certificate.files.length > 1 && (
					<div className="pointer-events-none absolute top-2 left-2 flex items-center gap-1 rounded-lg bg-zinc-900/75 px-2 py-1 text-[0.65rem] font-medium text-white backdrop-blur-sm dark:bg-black/48">
						<span className="icon-[carbon--layers] text-sm" aria-hidden />
						{certificate.files.length}
					</div>
				)}
				<div className="pointer-events-none absolute inset-0 flex items-end justify-end p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
					<span className="flex items-center gap-1 rounded-lg bg-zinc-900/75 px-2 py-1 text-[0.65rem] font-medium text-white backdrop-blur-sm dark:bg-black/48">
						Enlarge <span className="icon-[carbon--zoom-in] text-sm" aria-hidden />
					</span>
				</div>
			</div>

			<div className="px-1 pt-2 pb-1">
				<p className="truncate text-sm font-semibold">{certificate.name}</p>
				<p className="mt-0.5 truncate text-xs font-medium text-zinc-400">
					{certificate.issuer} · {certificate.year}
				</p>
			</div>
		</button>
	)
}
