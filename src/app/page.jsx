import BlendedPortrait from "@/components/BlendedPortrait"
import BookingCta from "@/components/BookingCta"
import HeroAccordion from "@/components/HeroAccordion"
import PhotoStack from "@/components/PhotoStack"
import ServicesBento from "@/components/ServicesBento"
import MyLink from "@/components/ui/my-link"
import { whatsappLink } from "@/lib/contact"
import { recentEvent } from "@/lib/events"
import { packageTiles } from "@/lib/services"

const HomePage = () => {
	return (
		<main className="bg-paper text-ink">
			<section className="bg-ink pt-[90px]">
				<HeroAccordion />
			</section>

			<section className="border-b border-ink/15">
				<div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:px-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
					<div className="reveal space-y-5">
						<p className="eyebrow">Black Photography</p>
						<h1 className="text-5xl leading-[1.05] sm:text-6xl">
							Wedding stories, framed with calm direction and honest emotion
						</h1>
					</div>
					<div className="flex flex-wrap gap-3 lg:justify-end">
						<MyLink
							href={whatsappLink()}
							target="_blank"
							rel="noreferrer noopener"
							size="lg">
							Check your date on WhatsApp
						</MyLink>
						<MyLink
							href="/services"
							size="lg">
							See packages
						</MyLink>
					</div>
				</div>
			</section>

			<section className="grain relative isolate border-b border-ink/15 bg-ink/[0.04]">
				<div className="mx-auto max-w-7xl px-4 py-20 sm:px-8">
					<div className="reveal mb-10 flex flex-col gap-4 px-2 sm:flex-row sm:items-end sm:justify-between sm:px-0">
						<div className="space-y-3">
							<p className="eyebrow">Recent events</p>
							<h2 className="text-4xl sm:text-5xl">{recentEvent.title}</h2>
						</div>
						<MyLink
							href="/portfolio"
							size="lg"
							className="w-fit">
							Full portfolio
						</MyLink>
					</div>
					<PhotoStack photos={recentEvent.photos} />
				</div>
			</section>

			<section className="grain relative isolate bg-ink text-paper">
				<div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:items-center">
					<BlendedPortrait />
					<div className="reveal max-w-xl space-y-6">
						<p className="eyebrow">About me</p>
						<h2 className="text-4xl sm:text-5xl">Hi, I&apos;m Al</h2>
						<p className="text-lg leading-8 text-paper/75">
							I&apos;m an experienced photographer and videographer focused on
							making wedding ceremonies memorable without forcing them. I
							photograph and film your day from the quiet preparation to the
							last dance, so it feels elegant, emotional, and fully yours.
						</p>
						<MyLink
							href="/about"
							variant="light"
							size="lg"
							className="w-fit">
							More about me
						</MyLink>
					</div>
				</div>
			</section>

			<section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
				<div className="reveal mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
					<div className="space-y-3">
						<p className="eyebrow">Packages</p>
						<h2 className="text-4xl sm:text-5xl">
							Wedding coverage from Ksh 30,000
						</h2>
					</div>
					<MyLink
						href="/services"
						size="lg"
						className="w-fit">
						All services
					</MyLink>
				</div>
				<ServicesBento tiles={packageTiles} />
			</section>

			<BookingCta />
		</main>
	)
}

export default HomePage
