import type { Certificate } from '~/data/certificates'

export function groupCertificatesByType(
	certificates: readonly Certificate[]
): Array<[type: string, certs: Certificate[]]> {
	const groups = new Map<string, Certificate[]>()
	for (const certificate of certificates) {
		const certs = groups.get(certificate.type) ?? []
		certs.push(certificate)
		groups.set(certificate.type, certs)
	}
	return [...groups.entries()]
}

export function certificateGroupId(type: string): string {
	return type.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function getCertificateImageUrl(id: string, page = 0): string {
	return page > 0 ? `/api/certificates/${id}?p=${page}` : `/api/certificates/${id}`
}
