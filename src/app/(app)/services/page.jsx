import BookingCta from "@/components/BookingCta"
import ServicesBento from "@/components/ServicesBento"
import {
	engagementShoot,
	familyShoot,
	packageTiles,
	ruracioShoot,
	weddingAddOns,
} from "@/lib/services"

const otherTiles = [
	{ service: ruracioShoot, className: "lg:col-span-2" },
	{ service: engagementShoot },
	{ service: familyShoot },
	{ service: weddingAddOns, className: "lg:col-span-2" },
	{
		photo: "/img/portfolio-img/Weddings/Wedding-40.jpg",
		caption: "Have a date in mind? Let's hold it for you.",
		href: "#book",
		label: "Check your date",
		className: "lg:col-span-2",
	},
]

const terms = [
	"Early booking of 2 weeks is recommended to secure the day.",
	"Booking is confirmed with a 50% deposit and remaining 50% on D-day.",
	"Get a KES 5,000 discount when you pay 80% deposit.",
	"Content is delivered via a flash disk provided by me.",
	"Wedding package add-ons attract an extra cost.",
	"Delivery timelines: photos in 48 hours, videos in 2 weeks.",
]

const Services = () => {
	return (
		<main className="bg-paper text-ink">
			<section className="mx-auto max-w-7xl px-6 pb-12 pt-[130px] sm:px-8">
				<p className="eyebrow">Services</p>
				<h1 className="mt-4 max-w-3xl text-5xl leading-tight sm:text-6xl">
					Photography and film for your wedding and the days around it
				</h1>
				<p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70">
					Every package lists exactly what you get, so you can compare them at a
					glance.
				</p>
			</section>

			<section className="mx-auto max-w-7xl px-6 pb-12 sm:px-8">
				<h2 className="mb-6 text-3xl">Wedding packages</h2>
				<ServicesBento tiles={packageTiles} />
			</section>

			<section className="mx-auto max-w-7xl px-6 pb-20 sm:px-8">
				<h2 className="mb-6 text-3xl">Shoots and add-ons</h2>
				<ServicesBento tiles={otherTiles} />
			</section>

			<section className="border-t border-ink/15 bg-paper">
				<div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
					<h2 className="text-3xl">Terms and details</h2>
					<ul className="mt-6 grid gap-x-10 gap-y-3 text-base leading-7 text-ink/70 md:grid-cols-2">
						{terms.map((term) => (
							<li
								key={term}
								className="border-l-2 border-gold pl-4">
								{term}
							</li>
						))}
					</ul>
				</div>
			</section>

			<BookingCta />
		</main>
	)
}

export default Services
