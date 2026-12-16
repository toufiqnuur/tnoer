import { createFileRoute } from '@tanstack/react-router'
import { getShorts } from '~/server/shorts'
import Hero from '~/components/hero'
import Contact from '~/components/contact'
import Posts from '~/features/posts/components/posts-section'
import Projects from '~/features/projects/components/project-section'
import Shorts from '~/features/shorts/components/shorts-section'
import ParticleWaveform from '~/components/particle-waveform'
import Teardowns from '~/features/teardowns/components/teardown-section'
import Certificates from '~/features/certificates/components/certificates-section'

export const Route = createFileRoute('/')({
	loader: async () => {
		const shorts = await getShorts()
		return { shorts }
	},
	staleTime: 5 * 60 * 1000,
	headers: () => ({
		'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
	}),
	component: Index
})

function Index() {
	const { shorts } = Route.useLoaderData()

	return (
		<main className="space-y-8 pb-8 md:space-y-12">
			<Hero />
			<Projects />
			<Certificates />
			<Shorts shorts={shorts} />
			<div className="relative overflow-x-clip">
				<div className="container relative py-8 grid md:grid-cols-2 gap-24 md:gap-8">
					<ParticleWaveform className="inset-x-[-15%] -inset-y-12 opacity-70 dark:opacity-80" />
					<div className="relative z-10">
						<Posts />
					</div>
					<div className="relative z-10">
						<Teardowns />
					</div>
				</div>
			</div>
			<Contact />
		</main>
	)
}
