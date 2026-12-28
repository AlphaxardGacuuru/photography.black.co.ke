import LoadingImage from "@/components/ui/loading-image"

// A slight tilt per card so the pile reads as a hand-dealt deck of prints.
const tilts = [-1.5, 1, -0.5, 1.5, -1, 0.5]

/**
 * Photos as prints that stack on top of each other as you scroll, like the
 * work panels on black developers. Every print is the same size, so the deck
 * stays neat, and each photo sits whole on the mount inside it. Screens
 * too short to fit a whole print scroll normally, so nothing gets covered
 * before it's seen.
 */
const PhotoStack = ({ photos }) => (
	<div className="flex flex-col gap-[8vh]">
		{photos.map((photo, index) => (
			<div
				key={photo.src}
				className="sticky top-[var(--print-top)] [@media(max-height:640px)]:static"
				style={{ "--print-top": `${100 + Math.min(index, 4) * 10}px` }}>
				<figure
					className="mx-auto w-full max-w-3xl rounded-[1rem] border border-ink/15 bg-paper p-3 shadow-[0_-12px_40px_rgba(20,17,13,0.16)] sm:p-4"
					style={{ transform: `rotate(${tilts[index % tilts.length]}deg)` }}>
					<div className="develop relative h-[min(calc(100svh-230px),calc((100vw-3.5rem)*1.25))] w-full bg-ink/5">
						<LoadingImage
							src={photo.src}
							alt={photo.alt}
							fill
							wrapperClassName="h-full w-full"
							className="object-contain"
							sizes="(max-width: 800px) 100vw, 768px"
						/>
					</div>
					<figcaption className="flex items-center justify-between px-1 pt-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">
						<span>{photo.category}</span>
						<span>
							{String(index + 1).padStart(2, "0")} /{" "}
							{String(photos.length).padStart(2, "0")}
						</span>
					</figcaption>
				</figure>
			</div>
		))}
	</div>
)

export default PhotoStack
