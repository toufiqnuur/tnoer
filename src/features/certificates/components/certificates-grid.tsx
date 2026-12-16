import { useState } from 'react'
import type { Certificate } from '~/data/certificates'
import { certificateGroupId, groupCertificatesByType } from '../lib/certificates'
import CertificateCard from './certificate-card'
import CertificateDialog from './certificate-dialog'

type CertificatesGridProps = {
	certificates: readonly Certificate[]
	limitPerGroup?: number
	className?: string
}

export default function CertificatesGrid({
	certificates,
	limitPerGroup,
	className
}: CertificatesGridProps) {
	const [selected, setSelected] = useState<Certificate | null>(null)
	const groups = groupCertificatesByType(certificates)

	return (
		<div className={className}>
			{groups.map(([type, certs]) => {
				const headingId = `certificates-${certificateGroupId(type)}`
				const visible = limitPerGroup ? certs.slice(0, limitPerGroup) : certs

				return (
					<section key={type} aria-labelledby={headingId} className="mt-10 first:mt-0">
						<div className="flex items-baseline gap-2">
							<h3 id={headingId} className="text-xl font-semibold">
								{type}
							</h3>
							<span className="text-sm font-medium text-zinc-400">{certs.length}</span>
						</div>

						<div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
							{visible.map((certificate) => (
								<CertificateCard
									key={certificate.id}
									certificate={certificate}
									onOpen={setSelected}
								/>
							))}
						</div>
					</section>
				)
			})}

			<CertificateDialog certificate={selected} onClose={() => setSelected(null)} />
		</div>
	)
}
