import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { CommandExplorer } from "@/components/command-explorer";
import { TopServers } from "@/components/top-servers";
import { ClosingCta } from "@/components/closing-cta";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
	return (
		<>
			<SiteHeader />
			<main id="main">
				<Hero />
				<Features />
				<CommandExplorer />
				<TopServers />
				<ClosingCta />
			</main>
			<SiteFooter />
		</>
	);
}
