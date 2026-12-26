import ApplicationLogo from "@/components/ApplicationLogo"
import { Spinner } from "@/components/ui/spinner"

const Loading = () => {
	return (
		<div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-ink px-6 text-gold">
			<ApplicationLogo width="11.5em" />
			<Spinner className="h-5 w-5 text-gold" />
		</div>
	)
}

export default Loading
