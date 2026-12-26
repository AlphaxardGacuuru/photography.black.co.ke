import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { LEGAL } from "@/lib/legal"

/**
 * A long-form legal page (booking terms, privacy) with a numbered table of
 * contents, in the same style as the contract page.
 */
const LegalDocument = ({ eyebrow, title, intro, sections }) => {
	return (
		<main className="bg-paper text-ink">
			<section className="mx-auto max-w-4xl px-6 pb-16 pt-28 sm:px-8">
				<Link
					href="/"
					className="mb-6 inline-flex items-center gap-2 text-sm text-ink/70 transition hover:text-ink">
					<ArrowLeft size={16} />
					Back
				</Link>

				<div className="rounded-[1.5rem] border border-ink/15 bg-paper p-8 sm:p-10">
					<p className="eyebrow">
						{eyebrow}
					</p>
					<h1 className="mt-3 text-4xl sm:text-5xl">
						{title}
					</h1>
					<p className="mt-2 text-sm text-ink/70">
						Last updated {LEGAL.lastUpdated}
					</p>

					<div className="mt-6 space-y-3 text-base leading-7 text-ink/70 [&_a]:underline [&_a]:underline-offset-4">
						{intro}
					</div>

					<nav
						aria-label="Contents"
						className="mt-8 rounded-xl border border-ink/15 bg-paper p-4">
						<p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">
							Contents
						</p>
						<ol className="grid list-decimal gap-1 pl-5 text-sm text-ink sm:grid-cols-2">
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
							<h2 className="text-2xl">
								{index + 1}. {section.title}
							</h2>
							<div className="mt-2 space-y-3 text-base leading-7 text-ink [&_a]:underline [&_a]:underline-offset-4 [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5">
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
