export const categories = ["All", "Wedding", "Portrait", "Kid"]

// Each category's photos live in their own folder
const folders = { Wedding: "Weddings", Portrait: "Portraits", Kid: "Kids" }

/** The curated portfolio, newest first. */
export const portfolioPhotos = [
	"Wedding-43",
	"Wedding-41",
	"Wedding-39",
	"Wedding-38",
	"Wedding-37",
	"Wedding-36",
	"Wedding-35",
	"Wedding-31",
	"Kid-10",
	"Portrait-10",
	"Wedding-28",
	"Kid-09",
	"Portrait-09",
	"Wedding-26",
	"Kid-08",
	"Portrait-08",
	"Wedding-23",
	"Kid-07",
	"Portrait-07",
	"Wedding-22",
	"Kid-06",
	"Portrait-06",
	"Wedding-18",
	"Kid-05",
	"Portrait-05",
	"Wedding-17",
	"Kid-04",
	"Portrait-04",
	"Wedding-16",
	"Kid-03",
	"Portrait-03",
	"Wedding-13",
	"Kid-02",
	"Portrait-02",
	"Wedding-12",
	"Kid-01",
	"Portrait-01",
	"Wedding-05",
].map((slug) => {
	const category = slug.split("-")[0]

	return {
		slug,
		category,
		src: `/img/portfolio-img/${folders[category]}/${slug}.jpg`,
		alt: `${category} photo by Black Photography`,
	}
})
