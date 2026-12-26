/** A recent shoot, shown as a stack of prints on the home page. */
export const recentEvent = {
	title: "Sam and Fridah's baby bump shoot",
	photos: [
		"dsc01221",
		"dsc01238",
		"dsc01298",
		"dsc01325",
		"dsc01360",
		"dsc01391",
		"dsc01425",
		"dsc01493",
		"dsc01557",
		"dsc01575",
		"dsc01585",
		"dsc01606",
	].map((name) => ({
		src: `/img/events/sam-fridah-baby-bump/${name}.jpg`,
		alt: "Sam and Fridah at their baby bump shoot",
		category: "Baby bump",
	})),
}
