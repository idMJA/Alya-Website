import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function PrivacyPage() {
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
					Privacy Policy for Alya-chan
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
						<h2 className="text-lg font-semibold text-ink">1. Overview</h2>
						<p>
							Alya-chan (&quot;the Bot&quot;, &quot;we&quot;, &quot;our&quot;)
							is an open-source Discord application designed to provide
							community engagement, automated member onboarding, cross-server
							communication, music playback, and utility tools. This Privacy
							Policy outlines what information we collect, how it is used, and
							how your privacy is protected.
						</p>
						<p>
							By adding or using Alya-chan in your Discord guild, you agree to
							the collection and handling of data as described in this policy.
						</p>
					</section>

					<section className="space-y-4 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							2. Information We Collect
						</h2>

						<div className="space-y-2">
							<h3 className="text-base font-medium text-ink">
								a. Guild Configuration Data (Stored at Rest)
							</h3>
							<p>
								To function properly across servers, the Bot stores minimal
								server configuration data in our secured database:
							</p>
							<ul className="list-disc space-y-2 pl-5">
								<li>
									<strong className="text-ink">Guild Identifiers:</strong>{" "}
									Discord Guild ID, configured channel IDs (e.g., dedicated
									chatbot channel, global chat channel, welcomer channel).
								</li>
								<li>
									<strong className="text-ink">Guild Preferences:</strong> Guild
									locale, prefix, and webhook credentials used strictly for
									relaying cross-server messages.
								</li>
								<li>
									<strong className="text-ink">No Personal Profiles:</strong>{" "}
									We do not collect or store real names, email addresses, IP
									addresses, or financial information of Discord users.
								</li>
							</ul>
						</div>

						<div className="space-y-2">
							<h3 className="text-base font-medium text-ink">
								b. Transient Gateway Data (Processed In-Memory, Not Stored)
							</h3>
							<ul className="list-disc space-y-2 pl-5">
								<li>
									<strong className="text-ink">Message Content:</strong> When
									messages are sent in designated chatbot channels, global chat
									channels, or when the Bot is mentioned, the text content and
									attachments are processed strictly in-memory to generate
									conversational responses or relay messages to connected
									partner channels.{" "}
									<strong className="text-ink">
										Message content is never stored permanently on disk or
										database.
									</strong>
								</li>
								<li>
									<strong className="text-ink">Member Events:</strong> When a
									new user joins or leaves a guild (
									<code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[12px] text-ink">
										GUILD_MEMBER_ADD
									</code>
									,{" "}
									<code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[12px] text-ink">
										GUILD_MEMBER_REMOVE
									</code>
									), member metadata (username, user ID, avatar) is accessed
									transiently to generate welcome or goodbye notification
									embeds.
								</li>
							</ul>
						</div>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							3. How We Use the Data
						</h2>
						<p>
							We use the collected information exclusively to deliver the
							Bot&apos;s core features:
						</p>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								<strong className="text-ink">Welcomer System:</strong> Sending
								onboarding and departure notifications when members join or
								leave a server.
							</li>
							<li>
								<strong className="text-ink">Cross-Server Global Chat:</strong>{" "}
								Relaying designated channel messages across participating partner
								servers.
							</li>
							<li>
								<strong className="text-ink">
									Conversational AI Companion:
								</strong>{" "}
								Formatting prompts for AI language models (Google Gemini /
								OpenRouter) to deliver interactive chat replies.
							</li>
							<li>
								<strong className="text-ink">Music &amp; Media Playback:</strong>{" "}
								Fetching audio streams via Lavalink and displaying playback
								status.
							</li>
						</ul>
						<p className="font-medium text-ink">
							We do NOT sell, lease, or monetize user data under any
							circumstances.
							<br />
							We do NOT use message content or user data to train proprietary
							machine learning or AI models.
						</p>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							4. Third-Party Services
						</h2>
						<p>
							Alya-chan interacts with third-party service providers solely to
							execute operational tasks:
						</p>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								<strong className="text-ink">Discord API:</strong> To
								communicate with Discord&apos;s gateway and REST services in
								compliance with Discord Developer Policy.
							</li>
							<li>
								<strong className="text-ink">
									AI Inference Providers (Google GenAI / OpenRouter):
								</strong>{" "}
								To generate chatbot responses. Queries are transmitted via
								secure HTTPS and subject to the respective provider&apos;s
								transient data policies.
							</li>
							<li>
								<strong className="text-ink">Lavalink Audio Nodes:</strong> To
								manage audio streaming.
							</li>
						</ul>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							5. Data Retention &amp; Deletion
						</h2>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								<strong className="text-ink">Retention Duration:</strong> Guild
								configuration data is retained only for as long as the Bot
								remains in the server or until an administrator deletes the
								configuration.
							</li>
							<li>
								<strong className="text-ink">Data Deletion on Demand:</strong>
								<ul className="mt-2 list-disc space-y-1.5 pl-5">
									<li>
										<strong className="text-ink">Self-Service:</strong> Server
										administrators can remove configured channels at any time
										using in-app slash commands (
										<code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[12px] text-ink">
											/chatbot delete
										</code>
										,{" "}
										<code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[12px] text-ink">
											/welcomer delete
										</code>
										,{" "}
										<code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[12px] text-ink">
											/globalchat delete
										</code>
										).
									</li>
									<li>
										<strong className="text-ink">
											Manual Deletion Request:
										</strong>{" "}
										Server owners and users may request full data deletion by
										contacting the developer via email at{" "}
										<code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[12px] text-ink">
											kiyomi@mja.moe
										</code>{" "}
										or opening a support ticket in our official Discord server.
										Deletion requests are fulfilled within 24 to 48 hours.
									</li>
								</ul>
							</li>
						</ul>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							6. Security &amp; Data Protection
						</h2>
						<p>
							We employ industry-standard security measures to safeguard data:
						</p>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								Database encryption at rest and secure transport encryption
								(TLS/HTTPS) for all network communications.
							</li>
							<li>
								Restricted access credentials; tokens and secrets are securely
								isolated and not exposed to unauthorized parties.
							</li>
						</ul>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							7. Policy Updates
						</h2>
						<p>
							We may periodically update this Privacy Policy to reflect feature
							additions or policy changes. The latest version will always be
							available in the official repository and documentation.
						</p>
					</section>

					<section className="space-y-3 border-t border-line/70 pt-8">
						<h2 className="text-lg font-semibold text-ink">
							8. Contact Information
						</h2>
						<p>
							If you have questions, concerns, or requests regarding this
							Privacy Policy, please contact:
						</p>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								<strong className="text-ink">Developer:</strong> Kiyomi Fujiwara
							</li>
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
