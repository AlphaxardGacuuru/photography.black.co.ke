import Link from "next/link"
import ApplicationLogo from "@/components/ApplicationLogo"
import Btn from "@/components/ui/button"

const Contract = () => {
	return (
		<main className="bg-paper text-ink">
			<section className="mx-auto max-w-4xl px-6 pb-16 pt-[130px] sm:px-8">
				<div className="rounded-[1.5rem] border border-ink/15 bg-paper p-8 sm:p-10">
					<div className="mb-8 flex flex-col items-center text-center">
						<ApplicationLogo />
						<p className="eyebrow mt-5">
							Contract
						</p>
						<h1 className="mt-3 text-4xl sm:text-5xl">
							Reserve your photography package
						</h1>
						<p className="mt-4 max-w-2xl text-base leading-7 text-ink/70">
							Share your event details and preferred package. This draft form
							helps start planning your coverage timeline and deliverables.
						</p>
					</div>

					<form className="grid gap-6">
						{/* Name Start */}
						<div className="grid gap-2">
							<label
								htmlFor="name"
								className="text-sm font-medium text-ink">
								Name
							</label>
							<input
								id="name"
								type="text"
								name="name"
								required
								className="h-12 rounded-xl border border-ink/15 bg-paper px-4 text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25"
							/>
						</div>
						{/* Name End */}

						{/* Package Start */}
						<div className="grid gap-2">
							<label
								htmlFor="package"
								className="text-sm font-medium text-ink">
								Select package
							</label>
							<select
								id="package"
								name="package"
								defaultValue=""
								className="h-12 rounded-xl border border-ink/15 bg-paper px-4 text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25">
								<option
									value=""
									disabled>
									Choose a package
								</option>
								<option>Wedding Plus</option>
								<option>Wedding Standard</option>
								<option>Wedding Budget</option>
								<option>Engagement Shoot</option>
								<option>Baby bump Shoot</option>
								<option>Family Shoot</option>
							</select>
						</div>
						{/* Package End */}

						<div className="grid gap-3 rounded-xl border border-ink/15 bg-paper p-4">
							<p className="text-sm font-medium text-ink">Add-ons</p>
							{/* Drone Start */}
							<label className="flex items-center gap-3 text-sm text-ink/70">
								<input
									type="checkbox"
									name="addon-drone"
									className="h-4 w-4 rounded border-ink/15 text-ink"
								/>
								Drone
							</label>
							{/* Drone End */}
							{/* Live Streaming Start */}
							<label className="flex items-center gap-3 text-sm text-ink/70">
								<input
									type="checkbox"
									name="addon-live-streaming"
									className="h-4 w-4 rounded border-ink/15 text-ink"
								/>
								Live Streaming
							</label>
							{/* Live Streaming End */}
						</div>

						<div className="grid gap-6 sm:grid-cols-2">
							{/* Date Start */}
							<div className="grid gap-2">
								<label
									htmlFor="date"
									className="text-sm font-medium text-ink">
									Date
								</label>
								<input
									id="date"
									type="date"
									name="date"
									className="h-12 rounded-xl border border-ink/15 bg-paper px-4 text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25"
								/>
							</div>
							{/* Date End */}
							{/* Duration Start */}
							<div className="grid gap-2">
								<label
									htmlFor="duration"
									className="text-sm font-medium text-ink">
									Duration in days (e.g. 1)
								</label>
								<input
									id="duration"
									type="number"
									name="duration"
									min={1}
									className="h-12 rounded-xl border border-ink/15 bg-paper px-4 text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25"
								/>
							</div>
							{/* Duration End */}
						</div>

						<div className="grid gap-3 rounded-xl border border-ink/15 bg-paper p-4">
							{/* Terms Start */}
							<label className="flex items-start gap-3 text-sm leading-6 text-ink/70">
								<input
									type="checkbox"
									name="terms"
									required
									className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink/15 text-ink"
								/>
								<span>
									I agree to the{" "}
									<Link
										href="/terms"
										target="_blank"
										className="text-ink underline underline-offset-4">
										Booking Terms
									</Link>{" "}
									and{" "}
									<Link
										href="/privacy"
										target="_blank"
										className="text-ink underline underline-offset-4">
										Privacy Policy
									</Link>
									.
								</span>
							</label>
							{/* Terms End */}

							{/* Portfolio Consent Start */}
							<label className="flex items-start gap-3 text-sm leading-6 text-ink/70">
								<input
									type="checkbox"
									name="portfolio_consent"
									className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink/15 text-ink"
								/>
								<span>
									You may feature my photos in your portfolio and social media
									(optional).
								</span>
							</label>
							{/* Portfolio Consent End */}
						</div>

						<Btn
							type="submit"
							size="lg"
							className="w-fit border-ink bg-ink text-paper backdrop-blur-none hover:bg-black">
							Submit contract request
						</Btn>
					</form>
				</div>
			</section>
		</main>
	)
}

export default Contract
