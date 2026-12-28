"use client"

import { useState } from "react"

import Btn from "@/components/ui/button"
import { email, phone, whatsappLink } from "@/lib/contact"
import { bookableServices } from "@/lib/services"

const fieldClass =
	"h-12 w-full rounded-xl border border-paper/30 bg-paper/5 px-4 text-paper outline-none transition [color-scheme:dark] focus:border-gold focus:ring-2 focus:ring-gold/30"

/**
 * Asks for the date and package, then opens WhatsApp with the enquiry
 * already typed, so booking takes one tap instead of a contact form.
 */
const BookingCta = () => {
	const [date, setDate] = useState("")
	const [service, setService] = useState(bookableServices[0].title)

	const onSubmit = (event) => {
		event.preventDefault()

		const day = new Date(`${date}T00:00`).toLocaleDateString("en-GB", {
			weekday: "long",
			day: "numeric",
			month: "long",
			year: "numeric",
		})

		window.open(
			whatsappLink(
				`Hi, are you available on ${day}? I'm interested in the ${service}.`
			),
			"_blank",
			"noopener,noreferrer"
		)
	}

	return (
		<section
			id="book"
			className="grain relative isolate scroll-mt-24 bg-ink text-paper">
			<div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
				<div className="reveal space-y-4">
					<p className="eyebrow">Booking</p>
					<h2 className="text-4xl leading-tight sm:text-5xl">
						Check if your date is free
					</h2>
					<p className="max-w-md text-lg leading-8 text-paper/80">
						Pick your date and package and I&apos;ll reply on WhatsApp. You can
						also call{" "}
						<a
							href={`tel:${phone}`}
							className="text-paper underline underline-offset-4">
							{phone}
						</a>{" "}
						or email{" "}
						<a
							href={`mailto:${email}?subject=Photography`}
							className="break-all text-paper underline underline-offset-4 sm:break-normal">
							{email}
						</a>
						.
					</p>
				</div>
				<form
					onSubmit={onSubmit}
					className="grid gap-5 rounded-[1.5rem] border border-paper/15 p-6 sm:grid-cols-2 sm:p-8">
					{/* Date Start */}
					<div className="grid gap-2">
						<label
							htmlFor="booking-date"
							className="text-sm text-paper/80">
							Date
						</label>
						<input
							id="booking-date"
							type="date"
							required
							value={date}
							onChange={(event) => setDate(event.target.value)}
							className={fieldClass}
						/>
					</div>
					{/* Date End */}

					{/* Package Start */}
					<div className="grid gap-2">
						<label
							htmlFor="booking-package"
							className="text-sm text-paper/80">
							Package
						</label>
						<select
							id="booking-package"
							value={service}
							onChange={(event) => setService(event.target.value)}
							className={fieldClass}>
							{bookableServices.map((item) => (
								<option
									key={item.title}
									value={item.title}
									className="text-ink">
									{item.title} ({item.price})
								</option>
							))}
						</select>
					</div>
					{/* Package End */}

					<Btn
						type="submit"
						size="lg"
						className="border-gold bg-gold text-ink backdrop-blur-none hover:bg-paper sm:col-span-2">
						Check on WhatsApp
					</Btn>
				</form>
			</div>
		</section>
	)
}

export default BookingCta
