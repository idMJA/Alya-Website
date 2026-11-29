import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Bot, Music, Shield, Terminal } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { INVITE_URL, SUPPORT_URL } from "@/lib/site";

const sections = [
	{
		title: "Getting Started",
		icon: BookOpen,
		items: [
			"Invite Alya-chan to your server with the required permissions.",
			"Use slash commands (`/play`, `/help`) or the default prefix `a!` (`a!play`, `a!help`).",
			"Change your server prefix anytime with `/prefix` or language with `/setlocale`.",
		],
	},
	{
		title: "Music (Lavalink)",
		icon: Music,
		items: [
			"Join a voice channel and run `/play <song or URL>` (Spotify search is enabled by default).",
			"Control playback with `/pause`, `/resume`, `/skip`, `/loop`, `/shuffle`, `/seek`, and `/volume`.",
			"View synced or live lyrics with `/lyrics` and manage the queue with `/queue`.",
		],
	},
	{
		title: "AI Chatbot & Global Chat",
		icon: Bot,
		items: [
			"Set up a dedicated AI chat channel using `/chatbot setup` or mention Alya-chan directly.",
			"Switch chatbot language personas (`en`, `id`, or `auto`) with `/chatbot locale`.",
			"Connect your server to cross-server Global Chat using `/globalchat setup`.",
		],
	},
	{
		title: "Moderation & Utilities",
		icon: Shield,
		items: [
			"Moderate members and channels with `/ban`, `/kick`, `/timeout`, `/softban`, `/lock`, `/unlock`, and `/slowmode`.",
			"Manage server assets with `/emoji` and `/sticker` commands.",
			"Run DNS and domain lookups directly in Discord with `/dig`, `/multi-dig`, and `/whois`.",
		],
	},
];

function renderInlineCode(text: string) {
	const parts = text.split(/(`[^`]+`)/g);
	return parts.map((part, index) => {
		if (part.startsWith("`") && part.endsWith("`")) {
			return (
				<code
					key={index}
					className="rounded border border-line bg-void px-1.5 py-0.5 font-mono text-[12px] text-ink"
				>
					{part.slice(1, -1)}
				</code>
			);
		}
		return part;
	});
}

export default function DocsPage() {
	return (
		<>
			<SiteHeader />
			<main className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
				<Link
					href="/"
					className="inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-ink"
				>
					<ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
					Back to home
				</Link>

				<h1 className="mt-6 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink text-balance">
					Documentation
				</h1>
				<p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-secondary">
					Read this once so you don&apos;t have to ask me twice. Everything you
					need to set up Alya-chan properly in your Discord server.
				</p>

				<div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
					{sections.map((section) => {
						const Icon = section.icon;
						return (
							<section
								key={section.title}
								className="rounded-2xl border border-line bg-surface p-6"
							>
								<div className="flex items-center gap-3">
									<span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
										<Icon size={18} strokeWidth={1.75} aria-hidden="true" />
									</span>
									<h2 className="text-lg font-semibold text-ink">
										{section.title}
									</h2>
								</div>
								<ul className="mt-5 space-y-3 text-sm leading-relaxed text-secondary">
									{section.items.map((item) => (
										<li key={item} className="flex gap-2.5">
											<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
											<span>{renderInlineCode(item)}</span>
										</li>
									))}
								</ul>
							</section>
						);
					})}
				</div>

				<div className="mt-12 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-6">
					<Button
						asChild
						className="min-h-11 rounded-lg bg-accent px-5 text-sm font-semibold text-accent-ink hover:bg-accent-strong"
					>
						<a href={INVITE_URL} target="_blank" rel="noopener noreferrer">
							Invite Bot
							<ArrowUpRight size={15} strokeWidth={2.25} aria-hidden="true" />
						</a>
					</Button>
					<Button
						asChild
						variant="outline"
						className="min-h-11 rounded-lg border-line bg-transparent px-5 text-sm font-medium text-ink hover:border-accent/60 hover:bg-raised hover:text-ink"
					>
						<Link href="/#commands">
							<Terminal size={15} strokeWidth={1.75} aria-hidden="true" />
							Browse all commands
						</Link>
					</Button>
					<Button
						asChild
						variant="outline"
						className="min-h-11 rounded-lg border-line bg-transparent px-5 text-sm font-medium text-ink hover:border-accent/60 hover:bg-raised hover:text-ink"
					>
						<a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
							Support Server
						</a>
					</Button>
				</div>
			</main>
			<SiteFooter />
		</>
	);
}
