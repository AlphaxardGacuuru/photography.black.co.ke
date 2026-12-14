import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { LEGAL } from "@/lib/legal"

/**
 * A long-form legal page (booking terms, privacy) with a numbered table of
 * contents, in the same cream and gold style as the contract page.
 */
const LegalDocument = ({ eyebrow, title, intro, sections }) => {
	return (
		<main className="bg-[linear-gradient(180deg,#faf6ef_0%,#f7f1e6_48%,#f8f3ea_100%)] text-[#2f2a24]">
			<section className="mx-auto max-w-4xl px-6 pb-16 pt-28 sm:px-8">
				<Link
					href="/"
					className="mb-6 inline-flex items-center gap-2 text-sm text-[#7a6a55] transition hover:text-[#2d261f]">
					<ArrowLeft size={16} />
					Back
				</Link>

				<div className="rounded-[2rem] border border-[#d5b26d] bg-[linear-gradient(160deg,rgba(255,200,98,0.24),rgba(255,247,235,0.96))] p-8 shadow-[0_24px_46px_rgba(160,120,54,0.18)] sm:p-10">
					<p className="text-sm uppercase tracking-[0.35em] text-[#c9973e]">
						{eyebrow}
					</p>
					<h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#2d261f] sm:text-4xl">
						{title}
					</h1>
					<p className="mt-2 text-sm text-[#7a6a55]">
						Last updated {LEGAL.lastUpdated}
					</p>

					<div className="mt-6 space-y-3 text-sm leading-7 text-[#5a4f42] [&_a]:underline [&_a]:underline-offset-4">
						{intro}
					</div>

					<nav
						aria-label="Contents"
						className="mt-8 rounded-xl border border-[#d5b26d]/60 bg-[#fff8eb] p-4">
						<p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6a55]">
							Contents
						</p>
						<ol className="grid list-decimal gap-1 pl-5 text-sm text-[#4b3f31] sm:grid-cols-2">
							{sections.map((section) => (
								<li key={section.id}>
									<a
										href={`#${section.id}`}
										className="hover:underline">
										{section.title}
									</a>
								</li>
							))}
						</ol>
					</nav>

					{sections.map((section, index) => (
						<section
							key={section.id}
							id={section.id}
							className="mt-10 scroll-mt-28">
							<h2 className="text-lg font-semibold tracking-tight text-[#2d261f]">
								{index + 1}. {section.title}
							</h2>
							<div className="mt-2 space-y-3 text-sm leading-7 text-[#4b3f31] [&_a]:underline [&_a]:underline-offset-4 [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5">
								{section.body}
							</div>
						</section>
					))}
				</div>
			</section>
		</main>
	)
}

export default LegalDocument
