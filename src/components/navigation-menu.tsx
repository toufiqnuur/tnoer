import React, { useState } from 'react'

interface IMenuToggle {
	open?: boolean
	onToggle?: (e?: React.MouseEvent<HTMLButtonElement>) => void
	className?: string
	ariaLabel?: string
}

const NAV_ITEMS = [
	{
		label: 'Projects',
		href: '/projects',
		iconClass: 'icon-[fluent--folder-open-24-filled]'
	},
	{
		label: 'Uses',
		href: '/uses',
		iconClass: 'icon-[fluent--toolbox-24-filled]'
	},
	{
		label: 'Guestbook',
		href: '/guestbook',
		iconClass: 'icon-[fluent--comment-24-filled]'
	}
]

export function MenuToggleButton({
	open,
	onToggle,
	className = '',
	ariaLabel = 'Toggle menu'
}: IMenuToggle) {
	const [internalOpen, setInternalOpen] = useState(false)

	const isControlled = typeof open === 'boolean'
	const isOpen = isControlled ? open : internalOpen

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		if (!isControlled) {
			setInternalOpen((prev) => !prev)
		}
		onToggle?.(e)
	}

	return (
		<button
			type="button"
			aria-label={ariaLabel}
			aria-expanded={isOpen}
			onClick={handleClick}
			className={`group relative flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-r border-b border-blue-500 bg-linear-to-tl from-blue-500/90 to-blue-400/90 text-sm font-semibold text-white shadow-md backdrop-blur-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:from-blue-600/90 dark:to-blue-500/90 ${className}`}
		>
			<span
				className={`absolute transition-transform duration-200 ease-out ${
					isOpen
						? 'translate-y-0 delay-0'
						: '-translate-y-1 delay-150 group-hover:translate-y-0 group-hover:delay-0 group-focus-visible:translate-y-0 group-focus-visible:delay-0'
				}`}
			>
				<span
					className={`block h-0.5 w-5 rounded-full border-b border-zinc-300 bg-zinc-100 transition-transform duration-200 ease-out ${
						isOpen
							? 'rotate-45 delay-150'
							: 'rotate-0 delay-0 group-hover:rotate-45 group-hover:delay-150 group-focus-visible:rotate-45 group-focus-visible:delay-150'
					}`}
				/>
			</span>

			<span
				className={`absolute transition-transform duration-200 ease-out ${
					isOpen
						? 'translate-y-0 delay-0'
						: 'translate-y-1 delay-150 group-hover:translate-y-0 group-hover:delay-0 group-focus-visible:translate-y-0 group-focus-visible:delay-0'
				}`}
			>
				<span
					className={`block h-0.5 w-5 rounded-full border-b border-zinc-300 bg-zinc-100 transition-transform duration-200 ease-out ${
						isOpen
							? '-rotate-45 delay-150'
							: 'rotate-0 delay-0 group-hover:-rotate-45 group-hover:delay-150 group-focus-visible:-rotate-45 group-focus-visible:delay-150'
					}`}
				/>
			</span>
		</button>
	)
}

export default function NavigationMenu() {
	const [isOpen, setIsOpen] = useState(false)

	return (
		<div className="relative flex justify-end">
			<div className="rounded-2xl border border-white/50 bg-white/50 p-2 shadow-md backdrop-blur-2xl dark:border-zinc-800 dark:bg-zinc-900/50 lg:hidden">
				<MenuToggleButton open={isOpen} onToggle={() => setIsOpen((prev) => !prev)} />
			</div>

			<div
				aria-hidden={!isOpen}
				style={{
					transitionTimingFunction: isOpen
						? 'cubic-bezier(0.22, 1, 0.36, 1)'
						: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
				}}
				className={`flex items-center gap-2 rounded-2xl border border-white/50 bg-white/80 p-2 shadow-md backdrop-blur-2xl
					dark:border-zinc-800 dark:bg-zinc-900/50
					lg:flex lg:opacity-100 lg:translate-y-0 lg:pointer-events-auto
					max-lg:absolute max-lg:top-20 max-lg:right-0 max-lg:z-50 max-lg:w-45 max-lg:flex-col max-lg:origin-top
					max-lg:transition-[opacity,transform] ${
					isOpen
						? 'max-lg:duration-280 max-lg:opacity-100 max-lg:translate-y-0 max-lg:pointer-events-auto'
						: 'max-lg:duration-220 max-lg:opacity-0 max-lg:-translate-y-1.5 max-lg:pointer-events-none'
				} `}
			>
				{NAV_ITEMS.map((item, idx) => (
					<a
						key={item.href}
						href={item.href}
						onClick={() => setIsOpen(false)}
						style={{
							transitionDelay: isOpen ? `${idx * 65 + 60}ms` : '0ms',
							transitionTimingFunction: isOpen
								? 'cubic-bezier(0.22, 1, 0.36, 1)'
								: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
						}}
						className={`flex items-center gap-1.5 rounded-xl border-r border-b border-blue-200 bg-linear-to-tl from-blue-100 to-transparent p-2 font-medium text-blue-500
							dark:border-zinc-700 dark:from-zinc-900 dark:to-zinc-800 dark:text-blue-400
							max-lg:w-full max-lg:transition-[opacity,transform]
							lg:opacity-100 lg:translate-y-0 ${
							isOpen
								? 'max-lg:duration-240 max-lg:opacity-100 max-lg:translate-y-0'
								: 'max-lg:duration-180 max-lg:opacity-0 max-lg:-translate-y-1'
						} `}
					>
						<span className={`${item.iconClass} block text-xl`} />
						<span>{item.label}</span>
					</a>
				))}
			</div>
		</div>
	)
}
