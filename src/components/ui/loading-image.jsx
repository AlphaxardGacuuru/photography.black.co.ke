"use client"

import Image from "next/image"
import { useState } from "react"

import { cn } from "@/lib/utils"
import { Spinner } from "@/components/ui/spinner"

const LoadingImage = ({
	alt,
	className,
	wrapperClassName,
	overlayClassName,
	onLoad,
	onError,
	...props
}) => {
	const [isLoading, setIsLoading] = useState(true)

	const handleLoad = (event) => {
		setIsLoading(false)
		onLoad?.(event)
	}

	const handleError = (event) => {
		setIsLoading(false)
		onError?.(event)
	}

	return (
		<div className={cn("relative", wrapperClassName)}>
			<Image
				{...props}
				alt={alt}
				onLoad={handleLoad}
				onError={handleError}
				className={cn(
					"transition-opacity duration-500",
					isLoading ? "opacity-0" : "opacity-100",
					className
				)}
			/>
			{isLoading ? (
				<div
					aria-hidden="true"
					className={cn(
						"absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-inherit",
						// Its own background, not merged, since tailwind-merge can't
						// tell the theme's colour names apart from other bg- classes
						overlayClassName || "bg-ink/10"
					)}>
					<Spinner className="relative z-10 h-5 w-5 text-gold" />
					<span className="relative z-10 text-xs font-medium uppercase tracking-[0.18em] opacity-70">
						Loading image
					</span>
				</div>
			) : null}
		</div>
	)
}

export default LoadingImage
