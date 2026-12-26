"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/**
 * One card in a scroll stack below large screens. It sticks a little lower
 * than the card before it, and a card taller than the screen only sticks once
 * its bottom is in view, so the next card never covers it unread.
 */
const StackCard = ({ index, className, children }) => {
	const ref = useRef(null)
	const [height, setHeight] = useState(0)

	useEffect(() => {
		const observer = new ResizeObserver(([entry]) =>
			setHeight(entry.target.offsetHeight)
		)

		observer.observe(ref.current)

		return () => observer.disconnect()
	}, [])

	return (
		<div
			ref={ref}
			className={cn("max-lg:sticky", className)}
			style={{
				top: `min(${100 + Math.min(index, 4) * 12}px, calc(100svh - ${height}px - 16px))`,
			}}>
			{children}
		</div>
	)
}

export default StackCard
