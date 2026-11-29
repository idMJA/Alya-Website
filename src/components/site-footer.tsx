import Image from "next/image";
import Link from "next/link";
import { GITHUB_URL, INVITE_URL, SUPPORT_URL, VOTE_URL } from "@/lib/site";

const footerLinks = [
	{ label: "Invite", href: INVITE_URL, external: true },
	{ label: "Vote on Top.gg", href: VOTE_URL, external: true },
	{ label: "Support server", href: SUPPORT_URL, external: true },
	{ label: "GitHub", href: GITHUB_URL, external: true },
	{ label: "Docs", href: "/docs", external: false },
	{ label: "Terms", href: "/terms", external: false },
	{ label: "Privacy", href: "/privacy", external: false },
];

export function SiteFooter() {
	return (
		<footer className="border-t border-line/70 bg-void">
			<div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
				<div className="lg:col-span-5">
					<div className="flex items-center gap-3">
						<Image
							src="/brand/alya-avatar.webp"
							alt=""
							width={32}
							height={32}
							className="rounded-full ring-1 ring-accent/40"
						/>
						<span className="text-base font-semibold tracking-[-0.02em] text-ink">
							Alya-chan
						</span>
					</div>
					<p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-secondary">
						A Discord bot for music, moderation, AI chat, DNS tools, and the
						small things that keep a server moving.
					</p>
				</div>

				<nav
					aria-label="Footer"
					className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:col-span-7 lg:justify-items-end"
				>
					{footerLinks.map((link) =>
						link.external ? (
							<a
								key={link.label}
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								className="text-sm text-secondary transition-colors hover:text-ink"
							>
								{link.label}
							</a>
						) : (
							<Link
								key={link.label}
								href={link.href}
								className="text-sm text-secondary transition-colors hover:text-ink"
							>
								{link.label}
							</Link>
						),
					)}
				</nav>
			</div>

			<div className="border-t border-line/70">
				<div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
					<p>
						Made with ❤️ by{" "}
						<a
							href="https://mja.moe"
							target="_blank"
							rel="noopener noreferrer"
							className="text-secondary underline decoration-line underline-offset-4 transition-colors hover:text-ink"
						>
							iaMJ
						</a>{" "}
						in Indonesia 🇮🇩
					</p>
					<p className="font-mono">
						Licensed under{" "}
						<a
							href="https://github.com/Moduris/Alya-chan/blob/master/LICENSE"
							target="_blank"
							rel="noopener noreferrer"
							className="text-secondary underline decoration-line underline-offset-4 transition-colors hover:text-ink"
						>
							AGPL-3.0
						</a>
					</p>
				</div>
			</div>
		</footer>
	);
}
