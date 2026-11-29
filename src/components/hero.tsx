"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { INVITE_URL } from "@/lib/site";

export function Hero() {
	const reduce = useReducedMotion();

	return (
		<section className="mx-auto grid min-h-[100dvh] max-w-[1400px] grid-cols-1 items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-24 lg:pt-24">
			<div className="lg:col-span-7">
				<motion.h1
					initial={reduce ? false : { opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
					className="max-w-[17ch] text-[clamp(2.75rem,7vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink text-balance"
				>
					I&apos;ll keep your server in order.
				</motion.h1>

				<motion.p
					initial={reduce ? false : { opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
					className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-secondary"
				>
					Music, moderation, AI chat, and DNS tools—handled properly in one fast
					Discord bot. Not that I&apos;m doing it just for you or anything.
				</motion.p>

				<motion.div
					initial={reduce ? false : { opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
					className="mt-9 flex flex-wrap items-center gap-3"
				>
					<Button
						asChild
						className="min-h-12 rounded-lg bg-accent px-6 text-[15px] font-semibold text-accent-ink hover:bg-accent-strong"
					>
						<a
							href={INVITE_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							Invite Bot
							<ArrowUpRight size={16} strokeWidth={2.25} aria-hidden="true" />
						</a>
					</Button>
					<Button
						asChild
						variant="outline"
						className="min-h-12 rounded-lg border-line bg-transparent px-6 text-[15px] font-medium text-ink hover:border-accent/60 hover:bg-raised hover:text-ink"
					>
						<Link href="#commands">
							<Terminal size={16} strokeWidth={1.75} aria-hidden="true" />
							Explore commands
						</Link>
					</Button>
				</motion.div>
			</div>

			<motion.div
				initial={reduce ? false : { opacity: 0, scale: 0.97 }}
				animate={
					reduce
						? { opacity: 1, scale: 1 }
						: { opacity: 1, scale: 1, y: [0, -6, 0] }
				}
				transition={
					reduce
						? { duration: 0.4 }
						: {
								opacity: { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
								scale: { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
								y: {
									duration: 5.5,
									repeat: Infinity,
									ease: "easeInOut",
									delay: 0.8,
								},
							}
				}
				className="relative mx-auto w-full max-w-[440px] lg:col-span-5"
			>
				<div className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-3">
					<div className="overflow-hidden rounded-xl">
						<Image
							src="/brand/alya-avatar.webp"
							alt="Alya-chan, an anime-inspired Discord bot character with silver hair"
							width={681}
							height={681}
							priority
							className="aspect-square w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025]"
						/>
					</div>
				</div>
			</motion.div>
		</section>
	);
}
