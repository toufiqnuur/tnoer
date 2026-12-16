export type Certificate = {
	id: string
	name: string
	type: string
	files: string[]
	issuer: string
	year: string
}

export const certificates: Certificate[] = [
	{
		id: 'kkni-cable-based-network-installation',
		name: 'KKNI Level II: Cable-Based Computer Network Installation',
		type: 'Certification',
		files: ['20261214_103836.avif', '20261214_103843.avif'],
		issuer: 'BNSP via LSP-P1 SMK N 1 Seyegan',
		year: '2021'
	},
	{
		id: 'kkni-configure-network-devices',
		name: 'KKNI Level II: Configure Computer Networking Devices',
		type: 'Certification',
		files: ['20261214_103854.avif', '20261214_103901.avif'],
		issuer: 'BNSP via LSP-P1 SMK N 1 Seyegan',
		year: '2021'
	},
	{
		id: 'kkni-routing-configuration',
		name: 'KKNI Level II: Routing Configuration on Computer Network Devices',
		type: 'Certification',
		files: ['20261214_103912.avif', '20261214_103917.avif'],
		issuer: 'BNSP via LSP-P1 SMK N 1 Seyegan',
		year: '2022'
	},

	{
		id: 'fiber-optic-course',
		name: 'Fiber Optic Course',
		type: 'Course',
		files: ['20261214_103456.avif'],
		issuer: 'DPTEI UNY',
		year: '2024'
	},

	{
		id: 'speaker',
		name: 'Speaker',
		type: 'Others',
		files: ['20261214_103503.avif'],
		issuer: 'UKM Restek UNY',
		year: '2024'
	}
]
