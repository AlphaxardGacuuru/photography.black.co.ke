import Link from "next/link"

import { email, facebook, instagram, phone, whatsappLink } from "@/lib/contact"

const footerLinks = [
	{ href: "/terms", label: "Booking Terms" },
	{ href: "/privacy", label: "Privacy Policy" },
]

const contactLinks = [
	{ href: whatsappLink(), label: "WhatsApp", external: true },
	{ href: `tel:${phone}`, label: phone },
	{ href: `mailto:${email}?subject=Photography`, label: email },
	{ href: instagram, label: "Instagram", external: true },
	{ href: facebook, label: "Facebook", external: true },
]

/** The footer under every page, with the contact details and legal links. */
const SiteFooter = () => {
	return (
		<footer className="border-t border-paper/10 bg-ink text-paper/80">
			<div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm sm:px-8">
				<nav
					aria-label="Contact"
					className="flex flex-wrap gap-x-6 gap-y-2">
					{contactLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							target={link.external ? "_blank" : undefined}
							rel={link.external ? "noreferrer noopener" : undefined}
							className="break-all transition hover:text-gold">
							{link.label}
						</a>
					))}
				</nav>
				<div className="flex flex-col justify-between gap-4 border-t border-paper/10 pt-6 sm:flex-row">
					<p>
						&copy; {new Date().getFullYear()} Black Photography. All rights
						reserved.
					</p>
					<nav
						aria-label="Legal"
						className="flex flex-wrap gap-x-6 gap-y-2">
						{footerLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								className="transition hover:text-gold">
								{link.label}
							</Link>
						))}
					</nav>
				</div>
			</div>
		</footer>
	)
}

export default SiteFooter
