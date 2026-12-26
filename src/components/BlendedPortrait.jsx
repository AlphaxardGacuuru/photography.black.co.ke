import { cn } from "@/lib/utils"
import LoadingImage from "@/components/ui/loading-image"

const fade =
	"[-webkit-mask-image:radial-gradient(ellipse_38%_58%_at_52%_40%,black_45%,transparent_100%)] [mask-image:radial-gradient(ellipse_38%_58%_at_52%_40%,black_45%,transparent_100%)]"

/**
 * Al's portrait, melted into a dark section. Lighten blending turns the
 * photo's pure black into the site's dark, and an oval fade hides its edges
 * (and the watermark in the corner). Below lg it's drawn wider than its
 * column so Al fills the width, with the faded sides cropped off.
 */
const BlendedPortrait = ({ className, priority = false }) => (
	<LoadingImage
		src="/img/bg-img/Me-3.jpg"
		alt="Portrait of Al"
		width={1731}
		height={973}
		priority={priority}
		wrapperClassName={cn("overflow-hidden", className)}
		overlayClassName="bg-ink"
		className={cn(
			"-ml-[25%] h-auto w-[150%] max-w-none mix-blend-lighten lg:ml-0 lg:w-full",
			fade
		)}
		sizes="(max-width: 1024px) 150vw, 50vw"
	/>
)

export default BlendedPortrait
