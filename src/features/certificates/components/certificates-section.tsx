import { Link } from '@tanstack/react-router'
import { certificates } from '~/data/certificates'
import CertificateCarousel from './certificate-carousel'

export default function CertificatesSection() {
	return (
		<div className="container py-8">
			<div className="flex items-center justify-between gap-4">
				<div>
					<h3 className="text-3xl font-bold md:text-4xl">
						<span className="text-zinc-400 dark:text-zinc-600">Paper</span> Certificates
					</h3>
					<p className="lg:text-lg font-medium text-zinc-400">Proof of work, paper trail.</p>
				</div>
				<Link to="/certificates" className="flex shrink-0 items-center gap-2">
					View all <span className="icon-[carbon--arrow-right]" />
				</Link>
			</div>

			<CertificateCarousel certificates={certificates.slice(0, 10)} className="mt-2" />
		</div>
	)
}
