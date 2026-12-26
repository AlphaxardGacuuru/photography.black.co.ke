"use client"

import { useState } from "react"

import BookingCta from "@/components/BookingCta"
import PhotoStack from "@/components/PhotoStack"
import { cn } from "@/lib/utils"
import { categories, portfolioPhotos } from "@/lib/portfolio"

const Portfolio = () => {
	const [activeCategory, setActiveCategory] = useState("All")

	const visiblePhotos = portfolioPhotos.filter(
		(photo) => activeCategory === "All" || photo.category === activeCategory
	)

	return (
		<main className="bg-paper text-ink">
			<section className="mx-auto max-w-7xl px-6 pb-12 pt-[130px] sm:px-8">
				<p className="eyebrow">Portfolio</p>
				<h1 className="mt-4 max-w-3xl text-5xl leading-tight sm:text-6xl">
					Weddings, portraits and family, as I delivered them
				</h1>
				<p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70">
					Every photo here is shown whole, exactly as it was edited. Scroll to
					deal through the deck.
				</p>
				<div className="mt-8 flex flex-wrap gap-2">
					{categories.map((category) => (
						<button
							key={category}
							type="button"
							onClick={() => setActiveCategory(category)}
							aria-pressed={activeCategory === category}
							className={cn(
								"rounded-full px-5 py-2 text-sm font-medium transition",
								activeCategory === category
									? "bg-ink text-paper"
									: "bg-ink/10 text-ink hover:bg-ink/15"
							)}>
							{category}
						</button>
					))}
				</div>
			</section>

			<section className="px-4 pb-24 sm:px-8">
				<PhotoStack
					key={activeCategory}
					photos={visiblePhotos}
				/>
			</section>

			<BookingCta />
		</main>
	)
}

export default Portfolio
