import { createFileRoute } from '@tanstack/react-router'
import { fetchCertificateFile, findCertificate, isS3Configured } from '~/server/certificates'

export const Route = createFileRoute('/api/certificates/$id')({
	server: {
		handlers: {
			GET: async ({ params, request }) => {
				const secFetchSite = request.headers.get('sec-fetch-site')
				if (secFetchSite === 'none' || secFetchSite === 'cross-site') {
					return new Response(null, { status: 404 })
				}
				const secFetchDest = request.headers.get('sec-fetch-dest')
				if (secFetchDest && secFetchDest !== 'image') {
					return new Response(null, { status: 404 })
				}

				const certificate = findCertificate(params.id)
				if (!certificate) {
					return new Response('Certificate not found', { status: 404 })
				}

				const rawPage = new URL(request.url).searchParams.get('p')
				const page = rawPage === null ? 0 : Number.parseInt(rawPage, 10)
				if (!Number.isInteger(page) || page < 0 || page >= certificate.files.length) {
					return new Response('Certificate page not found', { status: 404 })
				}

				if (!(await isS3Configured())) {
					return new Response('Certificate storage is not configured', { status: 503 })
				}

				const ifNoneMatch = request.headers.get('if-none-match')
				let object: Response
				try {
					object = await fetchCertificateFile(certificate.files[page], ifNoneMatch)
				} catch (error) {
					console.error(`[certificates] failed to fetch '${certificate.id}' p${page}`, error)
					return new Response('Failed to fetch certificate', { status: 502 })
				}

				const etag = object.headers.get('etag')
				if (object.status === 304) {
					return new Response(null, { status: 304, headers: etag ? { ETag: etag } : {} })
				}
				if (!object.ok || !object.body) {
					return new Response('Certificate not found', { status: 404 })
				}

				return new Response(object.body, {
					status: 200,
					headers: {
						'Content-Type': object.headers.get('content-type') ?? 'application/octet-stream',
						'Content-Length': object.headers.get('content-length') ?? '',
						'Content-Disposition': 'inline',
						'X-Content-Type-Options': 'nosniff',
						'Cache-Control': 'private, max-age=3600',
						...(etag ? { ETag: etag } : {})
					}
				})
			}
		}
	}
})
