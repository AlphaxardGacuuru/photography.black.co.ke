import { cn } from "@/lib/utils"
import StackCard from "@/components/StackCard"
import LoadingImage from "@/components/ui/loading-image"
import MyLink from "@/components/ui/my-link"

// Lifts each card off the one under it while they're stacked on small screens
const stackedEdge =
	"max-lg:border-paper/15 max-lg:shadow-[0_-16px_40px_rgba(20,17,13,0.35)]"

const ServiceTile = ({ service, image, imageClassName, wide }) => {
	const Icon = service.icon

	return (
		<article
			tabIndex={0}
			className={cn(
				"service-card flex h-full flex-col rounded-[1.5rem] border border-ink bg-ink p-8 text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/45 focus-visible:ring-offset-4 focus-visible:ring-offset-paper",
				stackedEdge,
				image && "min-h-[680px] lg:min-h-[520px]"
			)}>
			{image ? (
				<>
					<LoadingImage
						src={image}
						alt={service.title}
						fill
						wrapperClassName="absolute inset-0 -z-10"
						className={cn("object-cover", imageClassName)}
						sizes="(max-width: 1024px) 100vw, 50vw"
					/>
					<div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(20,17,13,0.05)_0%,rgba(20,17,13,0.7)_35%,rgba(20,17,13,0.94)_55%)]" />
				</>
			) : null}
			<Icon
				className={cn("service-card-icon mb-6 h-8 w-8", image && "mt-auto")}
			/>
			<h3 className="service-card-title text-3xl leading-tight">
				{service.title}
			</h3>
			<p className="mt-2 text-2xl font-semibold text-gold">{service.price}</p>
			<dl
				className={cn(
					"mt-6 grid gap-4 border-t border-paper/20 pt-6",
					wide && "lg:grid-cols-2 lg:gap-x-8"
				)}>
				{service.details.map((detail) => (
					<div key={detail.label}>
						<dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
							{detail.label}
						</dt>
						<dd className="mt-1 text-base leading-6">{detail.value}</dd>
					</div>
				))}
			</dl>
		</article>
	)
}

const PhotoTile = ({ photo, caption, href, label }) => (
	<div
		className={cn(
			"relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-ink p-8",
			stackedEdge
		)}>
		<LoadingImage
			src={photo}
			alt={caption}
			fill
			wrapperClassName="absolute inset-0"
			className="object-cover"
			sizes="(max-width: 1024px) 100vw, 50vw"
		/>
		<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,17,13,0)_30%,rgba(20,17,13,0.85)_100%)]" />
		<div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
			<p className="max-w-sm font-serif text-3xl leading-tight text-paper">
				{caption}
			</p>
			<MyLink
				href={href}
				variant="light"
				size="lg"
				className="w-fit">
				{label}
			</MyLink>
		</div>
	</div>
)

/**
 * The packages as a bento grid on large screens and a scroll stack below
 * that. Tiles are listed cheapest first, which is the order the stack shows
 * them in; the grid moves the large tile into place with explicit positions.
 */
const ServicesBento = ({ tiles }) => (
	<div className="flex flex-col gap-[6vh] lg:grid lg:grid-flow-dense lg:grid-cols-4 lg:gap-4">
		{tiles.map((tile, index) => (
			<StackCard
				key={tile.photo ?? tile.service.title}
				index={index}
				className={tile.className}>
				{tile.photo ? <PhotoTile {...tile} /> : <ServiceTile {...tile} />}
			</StackCard>
		))}
	</div>
)

export default ServicesBento
