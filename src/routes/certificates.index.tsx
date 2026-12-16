import { createFileRoute } from '@tanstack/react-router'
import CertificatesPage from '~/features/certificates/components/certificates-page'

export const Route = createFileRoute('/certificates/')({
	component: CertificatesPage
})
