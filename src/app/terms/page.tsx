import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function TermsPage() {
	return (
		<>
			<SiteHeader />
			<main className="mx-auto max-w-[860px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
				<Link
					href="/"
					className="inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-ink"
				>
					<ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
					Back to home
				</Link>

				<h1 className="mt-6 text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
					Terms of Service for Alya-chan
				</h1>

				<div className="mt-5 grid grid-cols-1 gap-1.5 rounded-2xl border border-line bg-surface p-5 text-sm text-secondary sm:grid-cols-2">
					<p>
						<strong className="text-ink">Effective Date:</strong> October 11,
						2026
					</p>
					<p>
						<strong className="text-ink">Last Updated:</strong> October 11, 2026
					</p>
					<p>
						<strong className="text-ink">Developer:</strong> Kiyomi Fujiwara
					</p>
					<p>
						<strong className="text-ink">Contact:</strong>{" "}
						<a
							href="mailto:kiyomi@mja.moe"
							className="underline decoration-line underline-offset-4 hover:text-ink"
						>
							kiyomi@mja.moe
						</a>{" "}
						/{" "}
						<a
							href="https://mja.moe"
							target="_blank"
							rel="noopener noreferrer"
							className="underline decoration-line underline-offset-4 hover:text-ink"
						>
							https://mja.moe
						</a>
					</p>
				</div>

				<div className="mt-10 space-y-8 text-[15px] leading-relaxed text-secondary">
					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							1. Acceptance of Terms
						</h2>
						<p>
							By inviting, configuring, or interacting with Alya-chan (&quot;the
							Bot&quot;), you agree to be bound by these Terms of Service
							(&quot;Terms&quot;) and Discord&apos;s{" "}
							<a
								href="https://discord.com/terms"
								target="_blank"
								rel="noopener noreferrer"
								className="text-ink underline decoration-line underline-offset-4 hover:text-accent"
							>
								Terms of Service
							</a>{" "}
							and{" "}
							<a
								href="https://discord.com/guidelines"
								target="_blank"
								rel="noopener noreferrer"
								className="text-ink underline decoration-line underline-offset-4 hover:text-accent"
							>
								Community Guidelines
							</a>
							. If you do not agree to these Terms, you must remove the Bot from
							your server immediately.
						</p>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">2. Permitted Use</h2>
						<p>
							You agree to use Alya-chan only for lawful purposes within Discord
							servers. You must not:
						</p>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								Use the Bot to violate Discord&apos;s Community Guidelines or
								Developer Terms of Service.
							</li>
							<li>
								Attempt to exploit, reverse engineer, DDoS, spam, or bypass rate
								limits of the Bot or its underlying APIs.
							</li>
							<li>
								Transmit malicious content, phishing links, hate speech, or
								illegal material through features such as the Cross-Server
								Global Chat or Chatbot.
							</li>
							<li>
								Impersonate bot administrators or misrepresent the Bot&apos;s
								functionality.
							</li>
						</ul>
						<p>
							Violation of these terms may result in blacklisting your user
							account or guild from using the Bot.
						</p>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							3. Service Availability &amp; Modifications
						</h2>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								Alya-chan is provided free of charge on an &quot;AS IS&quot; and
								&quot;AS AVAILABLE&quot; basis.
							</li>
							<li>
								We reserve the right to modify, suspend, or discontinue features
								of the Bot at any time with or without prior notice.
							</li>
							<li>
								While we strive for high uptime and reliability, we do not
								guarantee uninterrupted or error-free operation.
							</li>
						</ul>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							4. Intellectual Property &amp; Open Source License
						</h2>
						<p>
							Alya-chan is open-source software licensed under the{" "}
							<strong className="text-ink">
								GNU Affero General Public License v3.0 (AGPL-3.0)
							</strong>
							. You may inspect, modify, and distribute the source code in
							accordance with the license conditions detailed in the
							repository&apos;s{" "}
							<code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[12px] text-ink">
								LICENSE
							</code>{" "}
							file.
						</p>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							5. Limitation of Liability
						</h2>
						<p>
							To the maximum extent permitted by applicable law, the developers
							and contributors of Alya-chan shall not be held liable for any
							direct, indirect, incidental, special, consequential, or exemplary
							damages arising out of the use or inability to use the Bot.
						</p>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">6. Termination</h2>
						<p>
							We reserve the right to terminate or restrict access to the Bot
							for any user or server at our sole discretion, without liability,
							if these Terms or Discord&apos;s policies are violated.
						</p>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">7. Contact</h2>
						<p>
							For support, inquiries, or reports regarding these Terms:
						</p>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								<strong className="text-ink">Email:</strong>{" "}
								<code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[12px] text-ink">
									kiyomi@mja.moe
								</code>
							</li>
							<li>
								<strong className="text-ink">Website:</strong>{" "}
								<a
									href="https://mja.moe"
									target="_blank"
									rel="noopener noreferrer"
									className="text-ink underline decoration-line underline-offset-4 hover:text-accent"
								>
									https://mja.moe
								</a>
							</li>
							<li>
								<strong className="text-ink">Repository:</strong>{" "}
								<a
									href="https://github.com/Moduris/Alya-chan"
									target="_blank"
									rel="noopener noreferrer"
									className="text-ink underline decoration-line underline-offset-4 hover:text-accent"
								>
									https://github.com/Moduris/Alya-chan
								</a>
							</li>
						</ul>
					</section>
				</div>
			</main>
			<SiteFooter />
		</>
	);
}
