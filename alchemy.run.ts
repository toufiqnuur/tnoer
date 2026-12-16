import * as Alchemy from 'alchemy'
import * as Cloudflare from '@alchemy.run/cloudflare'
import * as Effect from 'effect/Effect'
import * as GitHub from '@alchemy.run/github'
import * as Output from 'alchemy/Output'
import * as Layer from 'effect/Layer'
import { shorts as shortsData } from './src/data/shorts'
import { Config } from 'effect'

export const ShortsKV = Cloudflare.KV.Namespace('ShortsKV')

export const Website = (name: string) =>
	Cloudflare.Website.Vite('Website', {
		env: {
			SHORTS_KV: ShortsKV,
			S3_ENDPOINT: Config.String('S3_ENDPOINT'),
			S3_BUCKET: Config.String('S3_BUCKET'),
			S3_REGION: Config.String('S3_REGION').pipe(Config.withDefault('auto')),
			S3_ACCESS_KEY_ID: Config.Redacted('S3_ACCESS_KEY_ID'),
			S3_SECRET_ACCESS_KEY: Config.Redacted('S3_SECRET_ACCESS_KEY'),
			S3_PREFIX: Config.String('S3_PREFIX')
		},
		name
	})

const SeedShorts = Alchemy.Action(
	'SeedShorts',
	Effect.gen(function* () {
		const kv = yield* Cloudflare.KV.ReadWriteNamespace(ShortsKV)
		return Effect.fn(function* (_input: { version: number }) {
			yield* kv.put('shorts:list', JSON.stringify(shortsData))
			return shortsData
		})
	}).pipe(Effect.provide(Cloudflare.KV.ReadWriteNamespaceLocal))
)

export default Alchemy.Stack(
	'noure',
	{
		providers: Layer.mergeAll(Cloudflare.providers(), GitHub.providers()),
		state: Cloudflare.state()
	},
	Effect.gen(function* () {
		const stage = yield* Alchemy.Stage
		const webname = stage === 'prod' ? 'me' : `me-${stage}`
		const website = yield* Website(webname)
		yield* SeedShorts({ version: 1 })

		if (process.env.PULL_REQUEST) {
			yield* GitHub.Comment('preview-comment', {
				owner: 'toufiqnuur',
				repository: 'tnoer',
				issueNumber: Number(process.env.PULL_REQUEST),
				body: Output.interpolate`
          ## Preview Deployed

          **URL:** ${website.url}

          Built from commit ${process.env.GITHUB_SHA?.slice(0, 7)}

          ---
          _This comment updates automatically with each push._
        `
			})
		}

		return { url: website.url }
	})
)

export type WebsiteEnv = Cloudflare.InferEnv<ReturnType<typeof Website>>
