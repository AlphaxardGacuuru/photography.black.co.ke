import Link from "next/link"
import LegalDocument from "@/components/legal/LegalDocument"
import { LEGAL } from "@/lib/legal"
import { phone, whatsappLink } from "@/lib/contact"

export const metadata = {
	title: `Booking Terms | ${LEGAL.appName}`,
}

const sections = [
	{
		id: "about",
		title: "About these terms",
		body: (
			<>
				<p>
					These Photography Booking Terms ("Terms") apply whenever you book{" "}
					{LEGAL.appName} ("we", "us"), operated by {LEGAL.operator} with{" "}
					{LEGAL.photographer} as the lead photographer, to photograph your
					wedding, event or shoot. "You" means the person who makes the booking.
				</p>
				<p>
					Your quote or contract sets out the package, add-ons, date, hours of
					coverage, price, deposit and delivery timeline for your booking. Where
					it says something different from these Terms, your quote or contract
					wins. Prices on our <Link href="/services">Services</Link> page are a
					guide until confirmed in your quote.
				</p>
				<p>
					These Terms are governed by the laws of Kenya, including the Consumer
					Protection Act, 2012, the Copyright Act, 2001 and the Data Protection
					Act, 2019. Nothing in them takes away rights you have under those laws
					that cannot be waived.
				</p>
			</>
		),
	},
	{
		id: "booking",
		title: "Making a booking",
		body: (
			<>
				<p>
					Sending us an enquiry or the contract form does not reserve a date. A
					booking is confirmed only when we have both agreed to the quote or
					contract and you have paid any deposit stated in it. Until then, the
					date may be offered to someone else.
				</p>
				<p>
					The balance is due as stated in your quote or contract. If it has not
					been paid by then, we may treat the booking as cancelled by you.
				</p>
			</>
		),
	},
	{
		id: "cancellation",
		title: "Cancelling or rescheduling",
		body: (
			<>
				<p>
					<strong>If you cancel:</strong> tell us in writing as early as possible.
					Whether any deposit or payment is refunded depends on the cancellation
					terms in your quote or contract, since a deposit holds the date and we
					turn away other work for it.
				</p>
				<p>
					<strong>If you want to reschedule:</strong> we will try to move your
					booking to a new date we are available, as stated in your quote or
					contract. Payments already made are carried over to the new date. A
					change of package or hours may change the price.
				</p>
				<p>
					<strong>If we cannot attend</strong> because of illness, emergency or
					events outside our control, we will try to arrange a suitably
					experienced replacement photographer with your agreement. If that is
					not possible, we will refund everything you have paid for the booking.
				</p>
			</>
		),
	},
	{
		id: "client",
		title: "Your responsibilities",
		body: (
			<ul>
				<li>
					Arrange access to the venue and any permission needed to photograph
					there, including any fees the venue charges for photographers, and
					permission to fly a drone if you booked that add-on.
				</li>
				<li>
					Give us an accurate timeline, location and contact person for the day,
					and tell us of any changes in good time.
				</li>
				<li>
					Let your guests know they may be photographed, and tell us about anyone
					who does not wish to be.
				</li>
				<li>
					Provide meals, rest breaks and safe working conditions for the
					photography team during long bookings, as agreed.
				</li>
			</ul>
		),
	},
	{
		id: "coverage",
		title: "On the day",
		body: (
			<p>
				We will cover the agreed hours and take a professional approach to
				capturing the key moments listed with you in advance. Each event is
				different, so we cannot guarantee any particular shot, and we are not
				responsible for missed photos caused by venue restrictions, weather,
				delays to the schedule, or guests blocking the view. Extra time beyond the
				agreed hours is charged as stated in your quote or contract, if we are
				able to stay.
			</p>
		),
	},
	{
		id: "delivery",
		title: "Editing and delivery",
		body: (
			<>
				<p>
					We select and edit the best images in our own style and deliver them
					within the timeline agreed in your quote or contract, usually through
					an online gallery or download link. Unedited (raw) files are not
					delivered unless your package includes them.
				</p>
				<p>
					Please download and back up your photos when you receive them. We keep
					a backup for a limited time after delivery but cannot promise to keep
					your photos forever.
				</p>
			</>
		),
	},
	{
		id: "copyright",
		title: "Copyright and your licence",
		body: (
			<>
				<p>
					Under the Copyright Act, 2001, the photographer owns the copyright in
					the photos and videos we take. Once your booking is paid in full, you
					get a personal, non-exclusive, non-transferable licence to use them for
					personal purposes: printing them, sharing them with family and friends
					and posting them on your personal social media.
				</p>
				<p>
					You may not sell the photos, use them in advertising or commercial
					work, or enter them in competitions without our written permission.
					Please credit {LEGAL.appName} when you share them online, and do not
					apply filters or edits that misrepresent our work.
				</p>
			</>
		),
	},
	{
		id: "portfolio",
		title: "Our portfolio and social media",
		body: (
			<>
				<p>
					With your permission, given by ticking the box on the contract form or
					by telling us in writing, we may use a selection of photos from your
					booking in our portfolio, on this website, on our social media and in
					promotional material. We will never use photos that you have asked us
					to keep private.
				</p>
				<p>
					You can opt out at any time by telling us. If you opt out after photos
					have been posted, we will remove them from our
					website and social media, although we cannot recall printed material
					already distributed. See our <Link href="/privacy">Privacy Policy</Link>{" "}
					for more.
				</p>
			</>
		),
	},
	{
		id: "liability",
		title: "Liability",
		body: (
			<>
				<p>
					We use professional equipment and back up photos during and after the
					event. In the rare case that photos are lost or damaged through
					equipment failure or other causes, our total liability to you is
					limited to the fees you paid for the booking.
				</p>
				<p>
					To the extent the law allows, we are not liable for indirect or
					consequential loss. Nothing in these Terms limits liability for fraud,
					for death or personal injury caused by negligence, or any liability
					that cannot be limited under Kenyan law.
				</p>
			</>
		),
	},
	{
		id: "law",
		title: "Governing law and disputes",
		body: (
			<p>
				These Terms are governed by the laws of Kenya. If you have a complaint,
				contact us first and we will try to resolve it within 30 days. Any dispute
				we cannot resolve will be decided by the courts of Kenya.
			</p>
		),
	},
	{
		id: "contact",
		title: "Contact us",
		body: (
			<p>
				Questions about these Terms or your booking: email{" "}
				<a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a>, call{" "}
				<a href={`tel:${phone}`}>{phone}</a> or message us on{" "}
				<a href={whatsappLink()}>WhatsApp</a>.
			</p>
		),
	},
]

const Terms = () => {
	return (
		<LegalDocument
			eyebrow="Terms"
			title="Photography Booking Terms"
			intro={
				<p>
					Please read these Terms before you book. They explain how bookings,
					payments, cancellations, delivery and the use of your photos work.
				</p>
			}
			sections={sections}
		/>
	)
}

export default Terms
