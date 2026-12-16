import { AwsClient } from 'aws4fetch'
import { certificates } from '~/data/certificates'
import type { Certificate } from '~/data/certificates'

export function findCertificate(id: string): Certificate | undefined {
	return certificates.find((certificate) => certificate.id === id)
}

async function getWorkersEnv(): Promise<Cloudflare.Env | null> {
	try {
		return (await import('cloudflare:workers')).env
	} catch {
		return null
	}
}

async function getS3Env() {
	const env = await getWorkersEnv()
	if (
		!env?.S3_ENDPOINT ||
		!env?.S3_BUCKET ||
		!env?.S3_ACCESS_KEY_ID ||
		!env?.S3_SECRET_ACCESS_KEY ||
		!env?.S3_PREFIX
	) {
		return null
	}
	return env
}

export async function isS3Configured(): Promise<boolean> {
	return (await getS3Env()) !== null
}

export async function fetchCertificateFile(
	file: string,
	ifNoneMatch?: string | null
): Promise<Response> {
	const env = await getS3Env()
	if (!env) throw new Error('Certificate storage is not configured')

	const prefix = env.S3_PREFIX.replace(/^\/+|\/+$/g, '')
	const objectKey = prefix ? `${prefix}/${file}` : file
	const endpoint = (env.S3_ENDPOINT ?? '').replace(/\/+$/, '')
	const url = `${endpoint}/${env.S3_BUCKET}/${objectKey}`

	const client = new AwsClient({
		accessKeyId: env.S3_ACCESS_KEY_ID,
		secretAccessKey: env.S3_SECRET_ACCESS_KEY,
		region: env.S3_REGION,
		service: 's3'
	})

	return client.fetch(url, {
		method: 'GET',
		headers: ifNoneMatch ? { 'If-None-Match': ifNoneMatch } : undefined
	})
}
