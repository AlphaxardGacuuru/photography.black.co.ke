"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"
import LoadingImage from "@/components/ui/loading-image"

const panels = [
	{
		label: "The groom",
		src: "/img/bg-img/the_groom.jpg",
		width: 2000,
		height: 1333,
	},
	{
		label: "The bride",
		src: "/img/bg-img/the_bride.jpg",
		width: 2000,
		height: 1333,
	},
	{
		label: "The vow",
		src: "/img/bg-img/the_vow.jpg",
		width: 2000,
		height: 1333,
	},
	{
		label: "Newly-weds",
		src: "/img/bg-img/newly.jpg",
		width: 2000,
		height: 1245,
	},
]

// How wide (desktop) or tall (phone) each closed panel is.
const STRIP = 72

/**
 * Four photos side by side; the open one is sized to its photo so it shows
 * whole and the others close to strips. Hovering, focusing or tapping a strip
 * opens it. On phones the panels stack and open downwards instead.
 */
const HeroAccordion = () => {
	const [active, setActive] = useState(0)

	const ratio = panels[active].width / panels[active].height

	return (
		<div
			className="flex flex-col md:h-[var(--hero-h)] md:flex-row"
			style={{
				"--hero-h": "max(420px, calc(85svh - 90px))",
				// The open panel's width: its photo's width at full height, leaving
				// room for the closed strips on narrower screens
				"--open-w": `min(calc(var(--hero-h) * ${ratio}), calc(100% - ${
					(panels.length - 1) * STRIP
				}px))`,
			}}>
			{panels.map((panel, index) => {
				const open = index === active

				return (
					<button
						key={panel.src}
						type="button"
						onClick={() => setActive(index)}
						onMouseEnter={() => setActive(index)}
						onFocus={() => setActive(index)}
						aria-label={panel.label}
						aria-pressed={open}
						className="group relative h-[var(--panel-h)] w-full shrink-0 overflow-hidden border-ink transition-[width,height] duration-700 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold md:h-full md:w-[var(--panel-w)] md:border-l first:md:border-l-0"
						style={{
							"--panel-h": open
								? `calc(100vw * ${panel.height / panel.width})`
								: `${STRIP}px`,
							"--panel-w": open
								? "var(--open-w)"
								: `calc((100% - var(--open-w)) / ${panels.length - 1})`,
						}}>
						<LoadingImage
							src={panel.src}
							alt={panel.label}
							fill
							priority={index === 0}
							wrapperClassName="h-full w-full"
							overlayClassName="bg-ink"
							className="object-cover"
							sizes="(max-width: 768px) 100vw, 75vw"
						/>
						<span
							className={cn(
								"absolute inset-0 bg-ink/60 transition-opacity duration-700",
								open ? "opacity-0" : "opacity-100 group-hover:opacity-40"
							)}
						/>
						<span
							className={cn(
								"absolute left-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-opacity duration-500",
								"top-1/2 -translate-y-1/2 md:bottom-6 md:left-1/2 md:top-auto md:-translate-x-1/2 md:translate-y-0 md:[writing-mode:vertical-rl] md:rotate-180",
								open ? "opacity-0" : "opacity-100"
							)}>
							{panel.label}
						</span>
					</button>
				)
			})}
		</div>
	)
}

export default HeroAccordion
