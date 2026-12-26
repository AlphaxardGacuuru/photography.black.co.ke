"use client"

import { useEffect, useState } from "react"

import BlendedPortrait from "@/components/BlendedPortrait"
import LoadingImage from "@/components/ui/loading-image"
import MyLink from "@/components/ui/my-link"
import { whatsappLink } from "@/lib/contact"

const qualities = [
	{
		label: "Patience",
		value: 90,
		description:
			"Calm direction throughout the day so every moment stays natural and relaxed.",
	},
	{
		label: "Creativity",
		value: 95,
		description:
			"Fresh framing, thoughtful light, and visual storytelling tailored to each couple.",
	},
	{
		label: "Commitment",
		value: 100,
		description:
			"Reliable preparation and delivery from first consultation to final gallery.",
	},
]

const specialties = [
	{
		label: "Photography",
		value: 100,
		description:
			"Editorial and documentary coverage designed for timeless wedding memories.",
	},
	{
		label: "Video",
		value: 100,
		description:
			"Cinematic films that preserve movement, sound, and atmosphere.",
	},
]

const About = () => {
	const [animateQualities, setAnimateQualities] = useState(false)
	const [animateSpecialties, setAnimateSpecialties] = useState(false)

	useEffect(() => {
		const qualityTimer = window.setTimeout(() => {
			setAnimateQualities(true)
		}, 120)
		const specialtyTimer = window.setTimeout(() => {
			setAnimateSpecialties(true)
		}, 320)

		return () => {
			window.clearTimeout(qualityTimer)
			window.clearTimeout(specialtyTimer)
		}
	}, [])

	return (
		<main className="bg-paper text-ink">
			<section className="bg-ink text-paper">
				<div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-[130px] sm:px-8 lg:grid-cols-2 lg:items-center">
					<div className="max-w-xl space-y-6">
						<p className="eyebrow">About me</p>
						<h1 className="text-5xl leading-tight sm:text-6xl">
							Hi, I&apos;m Al
						</h1>
						<p className="text-lg leading-8 text-paper/75">
							I&apos;m an experienced photographer and videographer focused on
							making wedding ceremonies memorable. Black Photography offers
							customized coverage to preserve your day with warmth, style, and
							honest storytelling.
						</p>
						<MyLink
							href={whatsappLink()}
							target="_blank"
							rel="noreferrer noopener"
							variant="light"
							size="lg"
							className="w-fit">
							Talk to me on WhatsApp
						</MyLink>
					</div>
					<BlendedPortrait
						priority
						className="order-first lg:order-none"
					/>
				</div>
			</section>

			<section className="border-y border-ink/15 bg-paper">
				<div className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
					<div className="mb-10 space-y-4">
						<p className="eyebrow">How I work</p>
						<h2 className="text-4xl sm:text-5xl">
							Patience, creativity, commitment
						</h2>
						<p className="max-w-3xl text-lg leading-8 text-ink/70">
							I understand that patience is a virtue and how valuable you are as
							a client, so I combine creativity and commitment to deliver
							coverage you can trust.
						</p>
					</div>
					<div className="grid gap-4 lg:grid-cols-3">
						{qualities.map((quality, index) => (
							<article
								key={quality.label}
								className="rounded-[1.5rem] border border-ink/15 bg-paper p-6">
								<div className="flex items-center justify-between gap-3">
									<h3 className="text-2xl">{quality.label}</h3>
									<span className="text-sm font-semibold text-ink">
										{quality.value}%
									</span>
								</div>
								<div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink/10">
									<div
										className="h-full rounded-full bg-gold"
										style={{
											width: animateQualities ? `${quality.value}%` : "0%",
											transitionProperty: "width",
											transitionDuration: "1800ms",
											transitionTimingFunction:
												"cubic-bezier(0.22, 1, 0.36, 1)",
											transitionDelay: `${index * 220}ms`,
										}}
									/>
								</div>
								<p className="mt-4 text-base leading-7 text-ink/70">
									{quality.description}
								</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
				<LoadingImage
					src="/img/bg-img/about3.jpg"
					alt="Wedding couple"
					width={1920}
					height={1280}
					wrapperClassName="overflow-hidden rounded-[1.5rem]"
					className="h-auto w-full"
					sizes="(max-width: 1024px) 100vw, 55vw"
				/>
				<div className="space-y-6">
					<p className="eyebrow">Photo and film</p>
					<h2 className="text-4xl sm:text-5xl">One person for both</h2>
					<div className="space-y-6">
						{specialties.map((specialty, index) => (
							<div key={specialty.label}>
								<div className="mb-2 flex items-center justify-between gap-3">
									<h3 className="text-2xl">{specialty.label}</h3>
									<span className="text-sm font-semibold text-ink">
										{specialty.value}%
									</span>
								</div>
								<div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
									<div
										className="h-full rounded-full bg-gold"
										style={{
											width: animateSpecialties ? `${specialty.value}%` : "0%",
											transitionProperty: "width",
											transitionDuration: "1800ms",
											transitionTimingFunction:
												"cubic-bezier(0.22, 1, 0.36, 1)",
											transitionDelay: `${index * 260}ms`,
										}}
									/>
								</div>
								<p className="mt-3 text-base leading-7 text-ink/70">
									{specialty.description}
								</p>
							</div>
						))}
					</div>
					<MyLink
						href="/portfolio"
						size="lg"
						className="w-fit">
						View portfolio
					</MyLink>
				</div>
			</section>
		</main>
	)
}

export default About
