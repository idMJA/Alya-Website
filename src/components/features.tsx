"use client";

import { motion, useReducedMotion } from "motion/react";
import { CardData, CardText, IconTile } from "./primitives";

const features = [
	{
		title: "Music that keeps up",
		body: "Queue, seek, loop, and lyrics over Lavalink. Twenty-two music commands with Spotify as the default search source.",
		icon: "music" as const,
		commands: ["/play", "/queue", "/lyrics"],
		span: "lg:col-span-7",
		className:
			"bg-[radial-gradient(120%_120%_at_10%_0%,rgba(242,135,183,0.11),transparent_60%)]",
		accent: true,
	},
	{
		title: "Chat that understands",
		body: "A configurable AI chatbot with Indonesian, English, and auto-detect personas.",
		icon: "sparkle" as const,
		commands: ["/chatbot"],
		span: "lg:col-span-5",
		className: "bg-raised/60",
		accent: false,
	},
	{
		title: "Moderation without noise",
		body: "Ban, kick, timeout, softban, lock, unlock, and slowmode with confirmation controls.",
		icon: "shield" as const,
		commands: ["/ban", "/timeout"],
		span: "lg:col-span-5",
		className: "",
		accent: false,
	},
	{
		title: "Answers from inside Discord",
		body: "DNS lookups, WHOIS, server info, and user info without leaving chat.",
		icon: "terminal" as const,
		commands: ["/dig", "/whois"],
		span: "lg:col-span-3",
		className:
			"bg-[linear-gradient(135deg,rgba(136,148,255,0.08),transparent_70%)]",
		accent: false,
	},
	{
		title: "Room to play",
		body: "Character cards, ship meters, fake posts, and a full set of minigames.",
		icon: "game" as const,
		commands: ["/waifu", "/ship"],
		span: "lg:col-span-4",
		className: "",
		accent: false,
	},
];

export function Features() {
	const reduce = useReducedMotion();

	return (
		<section id="features" className="border-t border-line/70">
			<div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
				<h2 className="max-w-[24ch] text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-ink text-balance">
					Five modules. Don&apos;t make me repeat myself.
				</h2>
				<p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-secondary">
					Everything a server actually needs every day, all in one place.
				</p>

				<div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
					{features.map((feature, index) => (
						<motion.div
							key={feature.title}
							initial={reduce ? false : { opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{
								duration: 0.5,
								delay: reduce ? 0 : index * 0.06,
								ease: [0.16, 1, 0.3, 1],
							}}
							className={feature.span}
						>
							<CardData
								className={`h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 ${feature.className}`}
							>
								<IconTile icon={feature.icon} accent={feature.accent} />
								<CardText title={feature.title} body={feature.body} />
								<div className="mt-6 flex flex-wrap gap-2 border-t border-line/80 pt-5">
									{feature.commands.map((command) => (
										<span
											key={command}
											className="rounded-md border border-line bg-void/70 px-2.5 py-1 font-mono text-[11px] text-secondary"
										>
											{command}
										</span>
									))}
								</div>
							</CardData>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
