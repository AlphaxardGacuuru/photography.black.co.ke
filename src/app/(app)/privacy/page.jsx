import Link from "next/link"
import LegalDocument from "@/components/legal/LegalDocument"
import { LEGAL } from "@/lib/legal"

export const metadata = {
	title: `Privacy Policy | ${LEGAL.appName}`,
}

const sections = [
	{
		id: "who-we-are",
		title: "Who we are",
		body: (
			<p>
				{LEGAL.appName} is operated by {LEGAL.operator} in Kenya. We are the data
				controller for the personal data described in this policy, and we process
				it in line with the Data Protection Act, 2019. For anything about your
				data, email <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>
				.
			</p>
		),
	},
	{
		id: "data-we-collect",
		title: "Data we collect",
		body: (
			<>
				<p>
					This website does not have accounts. We only collect personal data when
					you contact us or book:
				</p>
				<ul>
					<li>
						<strong>Enquiries:</strong> your name, phone number, email address or
						social media handle, and what you tell us about your event.
					</li>
					<li>
						<strong>Bookings:</strong> the package and add-ons you choose, the
						date, venue and duration of your event, your timeline and contact
						people for the day, and payment records.
					</li>
					<li>
						<strong>Photos and videos</strong> of you and your guests taken at
						your event.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "how-we-use",
		title: "How we use your data",
		body: (
			<ul>
				<li>
					To reply to you, prepare a quote, and plan, cover and deliver your
					booking (performance of our contract with you).
				</li>
				<li>To keep payment and tax records (legal obligation).</li>
				<li>
					To show selected photos in our portfolio and on social media (your
					consent, which you can withdraw at any time, as described in our{" "}
					<Link href="/terms">Booking Terms</Link>).
				</li>
			</ul>
		),
	},
	{
		id: "third-parties",
		title: "WhatsApp, Instagram and other platforms",
		body: (
			<p>
				If you contact us through WhatsApp, Instagram, Facebook, SMS or email, your
				messages also pass through that platform, which handles them under its own
				terms and privacy policy. We do not sell your personal data or share it
				with anyone except service providers who help us deliver your booking (for
				example, an online gallery or file transfer service), a second shooter or
				replacement photographer you have agreed to, or authorities where the law
				requires it.
			</p>
		),
	},
	{
		id: "retention",
		title: "How long we keep data",
		body: (
			<ul>
				<li>
					Enquiries that do not lead to a booking: deleted within 12 months.
				</li>
				<li>
					Booking and payment records: up to 7 years, to meet tax and accounting
					obligations.
				</li>
				<li>
					Your photos: kept for a limited time after delivery as a backup, and
					longer only for images used in our portfolio, unless you ask us to
					remove them.
				</li>
			</ul>
		),
	},
	{
		id: "cookies",
		title: "Cookies",
		body: (
			<p>
				We do not use analytics, advertising or tracking cookies. The site may set
				a security cookie needed for forms to work, and your browser may store a
				copy of the site so it loads faster and works offline. You can clear these
				in your browser settings at any time.
			</p>
		),
	},
	{
		id: "rights",
		title: "Your rights",
		body: (
			<>
				<p>
					Under the Data Protection Act, 2019 you have the right to be informed
					of how your data is used, to access it, to have it corrected or deleted,
					to object to its use, and to withdraw consent, including for the use of
					your photos in our portfolio.
				</p>
				<p>
					To use these rights, email{" "}
					<a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. If you
					are not satisfied with our response, you can complain to the Office of
					the Data Protection Commissioner at{" "}
					<a
						href="https://www.odpc.go.ke"
						target="_blank"
						rel="noreferrer">
						www.odpc.go.ke
					</a>
					.
				</p>
			</>
		),
	},
	{
		id: "changes",
		title: "Changes to this policy",
		body: (
			<p>
				We may update this policy from time to time. We will post the new version
				here and update the date above.
			</p>
		),
	},
]

const Privacy = () => {
	return (
		<LegalDocument
			eyebrow="Privacy"
			title="Privacy Policy"
			intro={
				<p>
					This policy explains what personal data {LEGAL.appName} collects when you
					contact us or book a shoot, how we use it, and the rights you have over
					it.
				</p>
			}
			sections={sections}
		/>
	)
}

export default Privacy
