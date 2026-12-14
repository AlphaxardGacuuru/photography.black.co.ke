import Link from "next/link"

const footerLinks = [
	{ href: "/contact", label: "Contact" },
	{ href: "/terms", label: "Booking Terms" },
	{ href: "/privacy", label: "Privacy Policy" },
]

/** The footer under every page, with the legal links. */
const SiteFooter = () => {
	return (
		<footer className="border-t border-[#dbb674]/40 bg-[rgba(32,24,16,0.92)] text-[#fff7ea]/80">
			<div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm sm:flex-row sm:px-8">
				<p>
					&copy; {new Date().getFullYear()} Black Photography. All rights
					reserved.
				</p>
				<nav
					aria-label="Legal"
					className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
					{footerLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className="transition hover:text-[#ffc862]">
							{link.label}
						</Link>
					))}
				</nav>
			</div>
		</footer>
	)
}

export default SiteFooter
