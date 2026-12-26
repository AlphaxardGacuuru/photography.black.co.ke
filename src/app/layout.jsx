import { Cormorant_Garamond, Nunito, Roboto } from "next/font/google"
import "@/app/global.css"
import { AppProvider } from "@/contexts/AppContext"
import AppContextInjector from "@/components/AppContextInjector"
import CsrfInitializer from "@/components/CsrfInitializer"
import Navigation from "@/app/Navigation"
import ScrollToTopButton from "@/components/ScrollToTopButton"
import SiteFooter from "@/components/SiteFooter"

const nunitoFont = Nunito({
	subsets: ["latin"],
	display: "swap",
	weight: ["200", "300", "400", "500", "600", "700"],
	variable: "--font-nunito",
	preload: true, // Preload for faster initial load
	adjustFontFallback: true, // Reduce layout shift
})

const robotoFont = Roboto({
	subsets: ["latin"],
	display: "swap",
	weight: ["100", "300", "400", "500", "700"],
	variable: "--font-roboto",
	preload: true, // Preload for faster initial load
	adjustFontFallback: true, // Reduce layout shift
})

const serifFont = Cormorant_Garamond({
	subsets: ["latin"],
	display: "swap",
	weight: ["400", "500", "600"],
	variable: "--font-serif",
	adjustFontFallback: true, // Reduce layout shift
})

const RootLayout = ({ children }) => {
	return (
		<html
			lang="en"
			className={`${nunitoFont.className} ${robotoFont.variable} ${serifFont.variable}`}
			suppressHydrationWarning>
			<body
				className="antialiased font-light bg-paper text-ink min-h-screen"
				suppressHydrationWarning>
				<AppProvider>
					<CsrfInitializer />
					<AppContextInjector>
						<Navigation />
						{children}
						<SiteFooter />
						<ScrollToTopButton />
					</AppContextInjector>
				</AppProvider>
			</body>
		</html>
	)
}

export const metadata = {
	title: "Laravel",
}

export const viewport = {
	themeColor: "#14110d",
}

export default RootLayout
