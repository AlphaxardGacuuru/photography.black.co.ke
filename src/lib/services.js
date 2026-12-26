import {
	Aperture,
	Camera,
	Clapperboard,
	Gem,
	Gift,
	Sparkles,
	Users,
	Video,
} from "lucide-react"

export const essentialPackage = {
	title: "Wedding Photography Essential",
	price: "Ksh 30,000",
	icon: Aperture,
	details: [
		{ label: "Team", value: "1 photographer" },
		{ label: "Photos", value: "150 edited, 5 retouched" },
		{ label: "Prints", value: "1 A5 mount" },
		{ label: "Delivery", value: "Flash disk" },
	],
}

export const budgetPackage = {
	title: "Wedding Photography Budget",
	price: "Ksh 50,000",
	icon: Camera,
	details: [
		{ label: "Team", value: "2 photographers" },
		{ label: "Photos", value: "250 edited, 10 retouched" },
		{ label: "Prints", value: "1 A3 mount, 1 photo magazine" },
		{ label: "Delivery", value: "Flash disk" },
		{ label: "Bonus", value: "Free engagement shoot" },
	],
}

export const standardPackage = {
	title: "Wedding Photography Standard",
	price: "Ksh 70,000",
	icon: Clapperboard,
	details: [
		{ label: "Team", value: "2 photographers, 2 cinematographers" },
		{ label: "Photos", value: "250 edited, 20 retouched" },
		{ label: "Prints", value: "1 A2 mount, 2 A3 mounts, 1 photo magazine" },
		{
			label: "Video",
			value: "Film (40 mins to 1.5 hrs), trailer (6 to 12 mins)",
		},
		{ label: "Delivery", value: "Flash disk" },
		{ label: "Bonus", value: "Free engagement shoot" },
	],
}

export const plusPackage = {
	title: "Wedding Photography Plus",
	price: "Ksh 100,000",
	icon: Sparkles,
	details: [
		{
			label: "Team",
			value: "2 photographers, 2 cinematographers, drone coverage",
		},
		{ label: "Photos", value: "250 edited, 30 retouched" },
		{
			label: "Prints",
			value: "1 A1 mount, 2 A2 mounts, 3 A3 mounts, 1 photo magazine",
		},
		{
			label: "Video",
			value: "Film (40 mins to 1.5 hrs), trailer (6 to 12 mins)",
		},
		{ label: "Delivery", value: "Flash disk" },
		{ label: "Bonus", value: "Free engagement shoot" },
	],
}

export const ruracioShoot = {
	title: "Ruracio Shoot",
	price: "Same as the wedding packages",
	icon: Gift,
	details: [
		{
			label: "Offer",
			value: "Ksh 10,000 off any wedding package when booked together",
		},
	],
}

export const engagementShoot = {
	title: "Engagement Shoot",
	price: "Ksh 10,000",
	icon: Gem,
	details: [
		{ label: "Photos", value: "30 edited, 30 retouched" },
		{ label: "Prints", value: "1 A3 mount" },
	],
}

export const familyShoot = {
	title: "Family and Baby Bump Shoot",
	price: "Ksh 10,000",
	icon: Users,
	details: [
		{ label: "Photos", value: "30 edited, 30 retouched" },
		{ label: "Prints", value: "1 A3 mount" },
	],
}

export const weddingAddOns = {
	title: "Wedding Add-ons",
	price: "Ksh 20,000 – 30,000",
	icon: Video,
	details: [
		{ label: "Drone coverage", value: "Ksh 30,000" },
		{ label: "Live streaming", value: "Ksh 20,000" },
	],
}

/** The four wedding packages, cheapest first, laid out for ServicesBento. */
export const packageTiles = [
	{ service: essentialPackage },
	{ service: budgetPackage },
	{ service: standardPackage, wide: true, className: "lg:col-span-2" },
	{
		service: plusPackage,
		image: "/img/portfolio-img/Weddings/Wedding-22.jpg",
		imageClassName: "object-[20%_center]",
		wide: true,
		className: "lg:col-span-2 lg:col-start-3 lg:row-span-2 lg:row-start-1",
	},
]

/** Everything a client can book, for the booking form's package list. */
export const bookableServices = [
	essentialPackage,
	budgetPackage,
	standardPackage,
	plusPackage,
	ruracioShoot,
	engagementShoot,
	familyShoot,
]
