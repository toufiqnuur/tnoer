import { certificates } from '~/data/certificates'
import CertificatesGrid from './certificates-grid'

export default function CertificatesPage() {
	return (
		<main className="container py-8">
			<header>
				<h1 className="text-3xl font-bold md:text-4xl">
					<span className="text-zinc-400 dark:text-zinc-600">Paper</span> Certificates
				</h1>
				<p className="lg:text-lg font-medium text-zinc-400">
					Certifications, courses and competitions
				</p>
			</header>

			<CertificatesGrid certificates={certificates} className="mt-8" />
		</main>
	)
}
